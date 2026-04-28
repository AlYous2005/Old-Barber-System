import { useEffect, useState, useCallback, useMemo, useRef } from "react";
import Sidebar from "./components/sidebar/Sidebar";
import HomePage from "./pages/HomePage";
import AppointmentsPage from "./pages/AppointmentsPage";
import ServicesPage from "./pages/ServicesPage";
import WorkingHoursPage from "./pages/WorkingHoursPage";
import ClosuresPage from "./pages/ClosuresPage";
import SettingsPage from "./pages/SettingsPage";
import AchievementsSummaryPage from "./pages/AchievementsSummaryPage";
import LoginPage from "./pages/LoginPage";
import SplashScreen from "./pages/SplashScreen";
import AuthTransitionPage from "./pages/AuthTransitionPage";
import LogoutTransitionPage from "./pages/LogoutTransitionPage";
import BarberProfileModal from "./components/BarberProfileModal";
import BarberPoleRefresh from "./components/BarberPoleRefresh";
import { readStoredSession, clearSession, writeSession } from "./authSession";
import {
  getAppointmentsDetails,
  getOtherAppointments,
  getBarberServices,
  getWorkingHours,
  updateWorkingHours,
  getBarberClosures,
  getBarberSettings,
  getBarberProfile,
  updateBarberProfile,
  uploadBarberProfileImage,
  confirmAppointment,
  cancelAppointment,
  checkInAppointment,
  noShowAppointment,
  createBarberService,
  updateBarberService,
  deleteBarberService,
  deleteBarberClosure,
  createBarberClosure,
  updateBarberClosure,
  getBarberTimeBlocks,
  createBarberTimeBlock,
  updateBarberTimeBlock,
  deleteBarberTimeBlock,
} from "./services/dashboardApi";

import {
  LayoutDashboard,
  CalendarDays,
  Scissors,
  Clock3,
  Ban,
  Settings2,
  BarChart3,
} from "lucide-react";

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("/service-worker.js")
      .then((registration) => {
        console.log(
          "Service Worker registered with scope: ",
          registration.scope,
        );
      })
      .catch((error) => {
        console.log("Service Worker registration failed: ", error);
      });
  });
}

function formatTime12Hour(time) {
  if (!time) return "--:--";

  const cleanTime = String(time).slice(0, 5);
  const [hourStr, minuteStr] = cleanTime.split(":");

  let hour = Number(hourStr);
  const minute = minuteStr;
  const period = hour >= 12 ? "PM" : "AM";

  hour = hour % 12;
  if (hour === 0) hour = 12;

  return `${hour}:${minute} ${period}`;
}

function App() {
  const [currentPage, setCurrentPage] = useState(() => {
    return localStorage.getItem("barber_current_page") || "home";
  });

  const [summary, setSummary] = useState({
    total: 0,
    confirmed: 0,
    cancelled: 0,
    noShow: 0,
    done: 0,
    other: 0,
  });

  const [appointments, setAppointments] = useState([]);
  const [otherAppointments, setOtherAppointments] = useState([]);
  const [services, setServices] = useState([]);
  const [workingHours, setWorkingHours] = useState([]);
  const [closures, setClosures] = useState([]);
  const [timeBlocks, setTimeBlocks] = useState([]);
  const [settings, setSettings] = useState(null);
  const [barberProfile, setBarberProfile] = useState(null);
  const [barberProfileLoading, setBarberProfileLoading] = useState(false);
  const [barberProfileSaving, setBarberProfileSaving] = useState(false);
  const [barberProfileModalRendered, setBarberProfileModalRendered] =
    useState(false);
  const [barberProfileModalAnimIn, setBarberProfileModalAnimIn] =
    useState(false);

  const [loading, setLoading] = useState(true);
  const [otherAppointmentsLoading, setOtherAppointmentsLoading] =
    useState(false);
  const [servicesLoading, setServicesLoading] = useState(false);
  const [workingHoursLoading, setWorkingHoursLoading] = useState(false);
  const [closuresLoading, setClosuresLoading] = useState(false);
  const [settingsLoading, setSettingsLoading] = useState(false);

  const [errorMessage, setErrorMessage] = useState("");
  const [actionLoadingId, setActionLoadingId] = useState(null);
  const [focusedAppointmentId, setFocusedAppointmentId] = useState(null);
  const [focusedNotificationType, setFocusedNotificationType] = useState(null);

  const [serviceActionLoadingId, setServiceActionLoadingId] = useState(null);
  const [workingHoursActionLoadingDay, setWorkingHoursActionLoadingDay] =
    useState(null);
  const [closureActionLoadingId, setClosureActionLoadingId] = useState(null);
  const [timeBlockActionLoadingId, setTimeBlockActionLoadingId] =
    useState(null);

  const [serviceFilter, setServiceFilter] = useState(null);

  const [pageAnimateIn, setPageAnimateIn] = useState(false);
  const [headerAnimateIn, setHeaderAnimateIn] = useState(false);
  const [homeTimelineRoot, setHomeTimelineRoot] = useState(null);
  const [isPremiumRefreshing, setIsPremiumRefreshing] = useState(false);
  const [isPremiumRefreshSuccess, setIsPremiumRefreshSuccess] = useState(false);
  const [isPremiumRefreshCoolingDown, setIsPremiumRefreshCoolingDown] =
    useState(false);

  const PREMIUM_REFRESH_VISUAL_START_MS = 140;
  const PREMIUM_REFRESH_MIN_FILL_MS = 1180;

  const PREMIUM_REFRESH_FILL_BEFORE_FETCH_MS = 1380;
const PREMIUM_REFRESH_SUCCESS_HOLD_MS = 760;
const PREMIUM_REFRESH_COOLDOWN_MS = 980;

  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  const [barberSession, setBarberSession] = useState(() => readStoredSession());
  const barberId = barberSession?.id ?? null;
  const [appPhase, setAppPhase] = useState(() =>
    readStoredSession()?.id ? "bootstrap" : "splash",
  );
  const bootstrapMinWaitRef = useRef(null);

  const applyNotificationIntent = useCallback(() => {
    if (typeof window === "undefined") return;

    const params = new URLSearchParams(window.location.search);
    const page = params.get("page");
    const appointmentIdParam = params.get("appointmentId");
    const appointmentId = appointmentIdParam
      ? Number(appointmentIdParam)
      : null;
    const notificationType = params.get("type");

    if (page === "appointments") {
      setCurrentPage("appointments");
    }

    if (appointmentId && Number.isFinite(appointmentId)) {
      setFocusedAppointmentId(appointmentId);
      setFocusedNotificationType(notificationType || null);
    }
  }, []);

  const date = useMemo(() => {
    const now = new Date();
    const localDate = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
    return localDate.toISOString().split("T")[0];
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setPageAnimateIn(true), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    applyNotificationIntent();

    const handlePopState = () => {
      applyNotificationIntent();
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, [applyNotificationIntent]);

  useEffect(() => {
    setHeaderAnimateIn(false);

    const timer = setTimeout(() => {
      setHeaderAnimateIn(true);
    }, 90);

    return () => clearTimeout(timer);
  }, [currentPage]);

  const normalizeAppointments = useCallback((rawAppointments = []) => {
    return rawAppointments.map((item) => ({
      id: item.id,
      customerName: item.customers?.cus_name || "زبون غير معروف",
      serviceName: item.services?.service_name || "خدمة غير معروفة",
      serviceId: item.service_id,
      startTime: item.appointment_start,
      endTime: item.appointment_end,
      status: item.status,
      appointmentDate: item.appointment_date,
    }));
  }, []);

  const loadDashboardData = useCallback(async ({ background = false } = {}) => {
  if (!barberId) return;

  try {
    if (!background) {
      setLoading(true);
    }

    setErrorMessage("");

    const appointmentsData = await getAppointmentsDetails(barberId, date);
    const rawAppointments = appointmentsData.data || [];

    setAppointments(normalizeAppointments(rawAppointments));

    setSummary((prev) => ({
      ...prev,
      total: rawAppointments.length,
      confirmed: rawAppointments.filter((item) => item.status === "confirmed").length,
      cancelled: rawAppointments.filter((item) => item.status === "cancelled").length,
      noShow: rawAppointments.filter((item) => item.status === "no_show").length,
      done: rawAppointments.filter((item) => item.status === "done").length,
    }));
  } catch (error) {
    console.error("Dashboard load error:", error.message);
    setErrorMessage("حدث خطأ أثناء تحميل بيانات لوحة التحكم");
  } finally {
    if (!background) {
      setLoading(false);
    }
  }
}, [barberId, date, normalizeAppointments]);

  const loadBarberProfileData = useCallback(async () => {
    if (!barberId) return;
    try {
      setBarberProfileLoading(true);

      const profileData = await getBarberProfile(barberId);
      setBarberProfile(profileData.data || null);
    } catch (error) {
      console.error("Barber profile load error:", error.message);
      setErrorMessage("حدث خطأ أثناء تحميل بيانات الحلاق");
    } finally {
      setBarberProfileLoading(false);
    }
  }, [barberId]);

  const loadOtherAppointmentsData = useCallback(async () => {
    if (!barberId) return;
    try {
      setOtherAppointmentsLoading(true);

      const appointmentsData = await getOtherAppointments(barberId, date);
      const rawAppointments = appointmentsData.data || [];

      const normalizedAppointments = rawAppointments.map((item) => ({
        id: item.id,
        customerName: item.customers?.cus_name || "زبون غير معروف",
        serviceName: item.services?.service_name || "خدمة غير معروفة",
        serviceId: item.service_id,
        startTime: formatTime12Hour(item.appointment_start),
        endTime: formatTime12Hour(item.appointment_end),
        status: item.status,
        appointmentDate: item.appointment_date,
      }));

      setOtherAppointments(normalizedAppointments);
    } catch (error) {
      console.error("Other appointments load error:", error.message);
      setErrorMessage("حدث خطأ أثناء تحميل الحجوزات الأخرى");
    } finally {
      setOtherAppointmentsLoading(false);
    }
  }, [barberId, date]);

  const loadServicesData = useCallback(async () => {
    if (!barberId) return;
    try {
      setServicesLoading(true);

      const servicesData = await getBarberServices(barberId);
      console.log("Services API response:", servicesData);

      const normalizedServices = Array.isArray(servicesData?.data)
        ? servicesData.data
        : Array.isArray(servicesData)
          ? servicesData
          : Array.isArray(servicesData?.data?.data)
            ? servicesData.data.data
            : [];

      setServices(normalizedServices);
    } catch (error) {
      console.error("Services load error:", error.message);
      setErrorMessage("حدث خطأ أثناء تحميل الخدمات");
    } finally {
      setServicesLoading(false);
    }
  }, [barberId]);

  const loadWorkingHoursData = useCallback(async () => {
    if (!barberId) return;
    try {
      setWorkingHoursLoading(true);
      const workingHoursData = await getWorkingHours(barberId);
      setWorkingHours(workingHoursData.data || []);
    } catch (error) {
      console.error("Working hours load error:", error.message);
      setErrorMessage("حدث خطأ أثناء تحميل ساعات العمل");
    } finally {
      setWorkingHoursLoading(false);
    }
  }, [barberId]);

  const loadClosuresData = useCallback(async () => {
    if (!barberId) return;
    try {
      setClosuresLoading(true);
      const [closuresData, timeBlocksData] = await Promise.all([
        getBarberClosures(barberId),
        getBarberTimeBlocks(barberId),
      ]);
      setClosures(closuresData.data || []);
      setTimeBlocks(timeBlocksData.data || []);
    } catch (error) {
      console.error("Closures load error:", error.message);
      setErrorMessage("حدث خطأ أثناء تحميل الإغلاقات وفترات عدم التوفر");
    } finally {
      setClosuresLoading(false);
    }
  }, [barberId]);

  const loadSettingsData = useCallback(async () => {
    if (!barberId) return;
    try {
      setSettingsLoading(true);
      const settingsData = await getBarberSettings(barberId);
      setSettings(settingsData.data || null);
    } catch (error) {
      console.error("Settings load error:", error.message);
      setErrorMessage("حدث خطأ أثناء تحميل الإعدادات");
    } finally {
      setSettingsLoading(false);
    }
  }, [barberId]);

 const refreshCurrentPageData = useCallback(async () => {
  if (currentPage === "home" || currentPage === "appointments") {
    await Promise.all([
      loadDashboardData({ background: true }),
      loadOtherAppointmentsData({ background: true }),
    ]);
    return;
  }

  if (currentPage === "services") {
    await loadServicesData();
    return;
  }

  if (currentPage === "workingHours") {
    await loadWorkingHoursData();
    return;
  }

  if (currentPage === "closures") {
    await loadClosuresData();
    return;
  }

  if (currentPage === "settings") {
    await Promise.all([loadSettingsData(), loadBarberProfileData()]);
    return;
  }

  await Promise.all([
    loadDashboardData({ background: true }),
    loadOtherAppointmentsData({ background: true }),
  ]);
}, [
  currentPage,
  loadDashboardData,
  loadOtherAppointmentsData,
  loadServicesData,
  loadWorkingHoursData,
  loadClosuresData,
  loadSettingsData,
  loadBarberProfileData,
]);

  useEffect(() => {
    if (appPhase !== "bootstrap" || !barberId) return undefined;

    let cancelled = false;
    const BOOTSTRAP_MIN_MS = 5000;

    const run = async () => {
      try {
        setErrorMessage("");
        const started = Date.now();
        await Promise.all([
          loadBarberProfileData(),
          loadDashboardData(),
          loadOtherAppointmentsData(),
        ]);
        const elapsed = Date.now() - started;
        const remaining = Math.max(0, BOOTSTRAP_MIN_MS - elapsed);
        if (remaining > 0 && !cancelled) {
          await new Promise((resolve) => {
            bootstrapMinWaitRef.current = setTimeout(() => {
              bootstrapMinWaitRef.current = null;
              resolve();
            }, remaining);
          });
        }
        if (!cancelled) setAppPhase("dashboard");
      } catch (e) {
        console.error("Bootstrap error:", e);
        if (!cancelled) {
          clearSession();
          setBarberSession(null);
          setAppPhase("login");
          setErrorMessage("تعذر التحقق من الجلسة. سجّل الدخول مجددًا.");
        }
      }
    };

    run();

    return () => {
      cancelled = true;
      if (bootstrapMinWaitRef.current) {
        clearTimeout(bootstrapMinWaitRef.current);
        bootstrapMinWaitRef.current = null;
      }
    };
  }, [
    appPhase,
    barberId,
    loadBarberProfileData,
    loadDashboardData,
    loadOtherAppointmentsData,
  ]);

  useEffect(() => {
    localStorage.setItem("barber_current_page", currentPage);
  }, [currentPage]);

  useEffect(() => {
    applyNotificationIntent();
  }, [applyNotificationIntent, appPhase]);

  useEffect(() => {
    if (currentPage !== "appointments") {
      setFocusedAppointmentId(null);
      setFocusedNotificationType(null);
    }
  }, [currentPage]);

  useEffect(() => {
    if (currentPage === "services" && services.length === 0) {
      loadServicesData();
    }
  }, [currentPage, services.length, loadServicesData]);

  useEffect(() => {
    if (currentPage === "workingHours" && workingHours.length === 0) {
      loadWorkingHoursData();
    }
  }, [currentPage, workingHours.length, loadWorkingHoursData]);

  useEffect(() => {
    if (appPhase === "dashboard" && barberId && currentPage === "closures") {
      loadClosuresData();
    }
  }, [currentPage, appPhase, barberId, loadClosuresData]);

  useEffect(() => {
    if (currentPage === "settings" && !settings) {
      loadSettingsData();
    }
  }, [currentPage, settings, loadSettingsData]);

  const openBarberProfileModal = useCallback(() => {
    setBarberProfileModalRendered(true);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setBarberProfileModalAnimIn(true));
    });
  }, []);

  const closeBarberProfileModal = useCallback(() => {
    setBarberProfileModalAnimIn(false);
    window.setTimeout(() => setBarberProfileModalRendered(false), 280);
  }, []);

  const handleCreateService = async (
    serviceName,
    durationMinutes,
    servicePrice,
  ) => {
    try {
      await createBarberService(
        barberId,
        serviceName,
        durationMinutes,
        servicePrice,
      );
      await loadServicesData();
    } catch (error) {
      setErrorMessage(error?.message || "حدث خطأ أثناء إضافة الخدمة");
      console.error("Error while creating service:", error);
      throw error;
    }
  };

  const handleSaveBarberProfile = async (updates) => {
    try {
      setBarberProfileSaving(true);
      setErrorMessage("");

      const updatedProfile = await updateBarberProfile(barberId, updates);
      setBarberProfile(updatedProfile.data || null);
      if (updatedProfile.data && barberSession) {
        const next = writeSession({
          id: barberId,
          name: updatedProfile.data.name,
          username: barberSession.username,
          profile_image_url: updatedProfile.data.profile_image_url,
        });
        setBarberSession(next);
      }
      closeBarberProfileModal();
    } catch (error) {
      console.error("Barber profile update error:", error.message);
      setErrorMessage(error?.message || "حدث خطأ أثناء تحديث بيانات الحلاق");
      throw error;
    } finally {
      setBarberProfileSaving(false);
    }
  };

  const handleUploadBarberProfileImage = async (imageFile) => {
    try {
      setBarberProfileSaving(true);
      setErrorMessage("");

      const response = await uploadBarberProfileImage(barberId, imageFile);
      setBarberProfile(response.data || null);
      if (response.data && barberSession) {
        const next = writeSession({
          id: barberId,
          name: response.data.name ?? barberSession.name,
          username: barberSession.username,
          profile_image_url: response.data.profile_image_url,
        });
        setBarberSession(next);
      }

      return response.data || null;
    } catch (error) {
      console.error("Barber profile image upload error:", error.message);
      setErrorMessage(error?.message || "حدث خطأ أثناء رفع صورة الحلاق");
      throw error;
    } finally {
      setBarberProfileSaving(false);
    }
  };

  const handleUpdateService = async (
    serviceId,
    serviceName,
    durationMinutes,
    servicePrice,
  ) => {
    setServiceActionLoadingId(serviceId);
    try {
      await updateBarberService(
        serviceId,
        serviceName,
        durationMinutes,
        servicePrice,
      );
      await loadServicesData();
    } finally {
      setServiceActionLoadingId(null);
    }
  };

  const handleDeleteService = async (serviceId, forceDelete = false) => {
    setServiceActionLoadingId(serviceId);
    try {
      setErrorMessage("");
      await deleteBarberService(serviceId, forceDelete);
      await loadServicesData();
      await loadDashboardData();
      await loadOtherAppointmentsData();
    } catch (error) {
      console.error("Archive service error:", error);

      if (error?.code === "HAS_ACTIVE_APPOINTMENTS") {
        throw error;
      }

      setErrorMessage(error?.message || "حدث خطأ أثناء تعطيل الخدمة");
      throw error;
    } finally {
      setServiceActionLoadingId(null);
    }
  };

  const handleViewLinkedAppointments = (serviceId, serviceName) => {
    setServiceFilter({
      serviceId,
      serviceName,
    });
    setCurrentPage("appointments");
  };

  const handleUpdateWorkingHours = async (dayOfWeek, updates) => {
    setWorkingHoursActionLoadingDay(dayOfWeek);
    try {
      await updateWorkingHours(barberId, dayOfWeek, updates);
      await loadWorkingHoursData();
    } finally {
      setWorkingHoursActionLoadingDay(null);
    }
  };

  const handleCreateClosure = async (closureDate, reason) => {
    setClosureActionLoadingId("create");

    try {
      setErrorMessage("");
      await createBarberClosure(barberId, closureDate, reason);
      await loadClosuresData();
    } catch (error) {
      console.error("Create closure error:", error.message);
      setErrorMessage(error?.message || "حدث خطأ أثناء إضافة يوم الإغلاق");
      throw error;
    } finally {
      setClosureActionLoadingId(null);
    }
  };

  const handleUpdateClosure = async (closureId, closureDate, reason) => {
    setClosureActionLoadingId(closureId);

    try {
      setErrorMessage("");
      await updateBarberClosure(closureId, closureDate, reason);
      await loadClosuresData();
    } catch (error) {
      console.error("Update closure error:", error.message);
      setErrorMessage(error?.message || "حدث خطأ أثناء تعديل يوم الإغلاق");
      throw error;
    } finally {
      setClosureActionLoadingId(null);
    }
  };

  const handleDeleteClosure = async (closureId) => {
    setClosureActionLoadingId(closureId);

    try {
      setErrorMessage("");
      await deleteBarberClosure(closureId);
      await loadClosuresData();
    } catch (error) {
      console.error("Delete closure error:", error.message);
      setErrorMessage(error?.message || "حدث خطأ أثناء حذف يوم الإغلاق");
      throw error;
    } finally {
      setClosureActionLoadingId(null);
    }
  };

  const handleCreateTimeBlock = async (payload) => {
    setTimeBlockActionLoadingId("tb-create");
    try {
      setErrorMessage("");
      await createBarberTimeBlock(barberId, payload);
      await loadClosuresData();
    } catch (error) {
      console.error("Create time block error:", error.message);
      setErrorMessage(error?.message || "حدث خطأ أثناء إضافة فترة عدم التوفر");
      throw error;
    } finally {
      setTimeBlockActionLoadingId(null);
    }
  };

  const handleUpdateTimeBlock = async (blockId, payload) => {
    setTimeBlockActionLoadingId(blockId);
    try {
      setErrorMessage("");
      await updateBarberTimeBlock(blockId, payload);
      await loadClosuresData();
    } catch (error) {
      console.error("Update time block error:", error.message);
      setErrorMessage(error?.message || "حدث خطأ أثناء تعديل فترة عدم التوفر");
      throw error;
    } finally {
      setTimeBlockActionLoadingId(null);
    }
  };

  const handleDeleteTimeBlock = async (blockId) => {
    setTimeBlockActionLoadingId(blockId);
    try {
      setErrorMessage("");
      await deleteBarberTimeBlock(blockId);
      await loadClosuresData();
    } catch (error) {
      console.error("Delete time block error:", error.message);
      setErrorMessage(error?.message || "حدث خطأ أثناء حذف فترة عدم التوفر");
      throw error;
    } finally {
      setTimeBlockActionLoadingId(null);
    }
  };

  const handleLoginSuccess = (session) => {
    setBarberSession(session);
    setAppPhase("bootstrap");
  };

  const LOGOUT_TRANSITION_MS = 3000;

  const handleLogout = () => {
    clearSession();
    setBarberSession(null);
    setAppPhase("logoutTransition");
    setCurrentPage("home");
    setAppointments([]);
    setOtherAppointments([]);
    setSummary({
      total: 0,
      confirmed: 0,
      cancelled: 0,
      noShow: 0,
      done: 0,
      other: 0,
    });
    setBarberProfile(null);
    setServices([]);
    setWorkingHours([]);
    setClosures([]);
    setTimeBlocks([]);
    setSettings(null);
    setErrorMessage("");
  };

  useEffect(() => {
    if (appPhase !== "logoutTransition") return undefined;
    const id = window.setTimeout(() => {
      setAppPhase("login");
    }, LOGOUT_TRANSITION_MS);
    return () => window.clearTimeout(id);
  }, [appPhase]);

  const updateAppointmentStatus = async (appointmentId, newStatus) => {
    try {
      setActionLoadingId(appointmentId);
      setErrorMessage("");

      if (newStatus === "confirmed") {
        await confirmAppointment(appointmentId);
      } else if (newStatus === "cancelled") {
        await cancelAppointment(appointmentId);
      } else if (newStatus === "checked_in") {
        await checkInAppointment(appointmentId);
      } else if (newStatus === "no_show") {
        await noShowAppointment(appointmentId);
      }

      await loadDashboardData();
      await loadOtherAppointmentsData();
    } catch (error) {
      console.error("Appointment action error:", error.message);
      setErrorMessage("حدث خطأ أثناء تحديث حالة الموعد");
    } finally {
      setActionLoadingId(null);
    }
  };

  const getPageMeta = () => {
    if (currentPage === "home") {
      return {
        title: "لوحة تحكم الحلاق",
        subtitle: "مرحبًا 👋 جاهز لإدارة عملك اليوم؟",
        badge: "Dashboard Overview",
        icon: LayoutDashboard,
      };
    }

    if (currentPage === "appointments") {
      return {
        title: "المواعيد",
        subtitle: "متابعة مواعيد اليوم والحجوزات القادمة بسهولة",
        badge: "Appointments Manager",
        icon: CalendarDays,
      };
    }

    if (currentPage === "achievementsSummary") {
      return {
        title: "ملخصات الإنجازات",
        subtitle: "متابعة أداء المواعيد والنتائج خلال الفترات المختلفة",
        badge: "Insights / Performance",
        icon: BarChart3,
      };
    }

    if (currentPage === "services") {
      return {
        title: "الخدمات",
        subtitle: "إدارة خدمات الحلاق ومددها وأسعارها بسهولة",
        badge: "Services Catalog",
        icon: Scissors,
      };
    }

    if (currentPage === "workingHours") {
      return {
        title: "ساعات العمل",
        subtitle: "تنظيم الجدول الأسبوعي وتحديد أوقات الدوام بدقة",
        badge: "Weekly Schedule",
        icon: Clock3,
      };
    }

    if (currentPage === "closures") {
      return {
        title: "التوفر والإغلاقات",
        subtitle: "إدارة أيام الإغلاق الكاملة وفترات عدم التوفر داخل الدوام",
        badge: "Availability & Closures",
        icon: Ban,
      };
    }

    if (currentPage === "settings") {
      return {
        title: "الإعدادات",
        subtitle: "تخصيص الإعدادات والتنبيهات بما يناسب طريقة عملك",
        badge: "Barber Preferences",
        icon: Settings2,
      };
    }

    return {
      title: "لوحة التحكم",
      subtitle: "",
      badge: "Dashboard",
      icon: LayoutDashboard,
    };
  };

  const pageMeta = getPageMeta();
  const HeaderIcon = pageMeta.icon;

  const AUTO_REFRESH_INTERVAL_MS = 30000;

  const runPremiumRefreshCycle = useCallback(async () => {
    if (
      appPhase !== "dashboard" ||
      currentPage !== "home" ||
      loading ||
      isPremiumRefreshing ||
      isPremiumRefreshSuccess ||
      isPremiumRefreshCoolingDown
    ) {
      return;
    }

    try {
      setIsPremiumRefreshSuccess(false);
      setIsPremiumRefreshCoolingDown(false);

      setIsPremiumRefreshing(true);

      await wait(PREMIUM_REFRESH_FILL_BEFORE_FETCH_MS);

      await refreshCurrentPageData();

      setIsPremiumRefreshing(false);
      setIsPremiumRefreshSuccess(true);

      await wait(PREMIUM_REFRESH_SUCCESS_HOLD_MS);

      setIsPremiumRefreshSuccess(false);
      setIsPremiumRefreshCoolingDown(true);

      await wait(PREMIUM_REFRESH_COOLDOWN_MS);

      setIsPremiumRefreshCoolingDown(false);
    } catch (error) {
      console.error("Premium auto refresh error:", error);
      setIsPremiumRefreshing(false);
      setIsPremiumRefreshSuccess(false);
      setIsPremiumRefreshCoolingDown(false);
    }
  }, [
    appPhase,
    currentPage,
    loading,
    isPremiumRefreshing,
    isPremiumRefreshSuccess,
    isPremiumRefreshCoolingDown,
    refreshCurrentPageData,
  ]);

  useEffect(() => {
    if (appPhase !== "dashboard" || currentPage !== "home" || loading) {
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      runPremiumRefreshCycle();
    }, AUTO_REFRESH_INTERVAL_MS);

    return () => window.clearInterval(intervalId);
  }, [appPhase, currentPage, loading, runPremiumRefreshCycle]);

  if (appPhase === "splash") {
    return <SplashScreen onContinue={() => setAppPhase("login")} />;
  }

  if (appPhase === "login") {
    return <LoginPage onLoginSuccess={handleLoginSuccess} />;
  }

  if (appPhase === "bootstrap") {
    return <AuthTransitionPage barberName={barberSession?.name || ""} />;
  }

  if (appPhase === "logoutTransition") {
    return <LogoutTransitionPage />;
  }

  return (
    <div
      className="dashboard-app-root"
      style={{
        ...styles.page,
        background: `
          radial-gradient(circle at 14% 16%, rgba(200, 130, 80, 0.09), transparent 28%),
          radial-gradient(circle at 88% 78%, rgba(120, 90, 70, 0.06), transparent 30%),
          linear-gradient(180deg, #fdfcfa 0%, #f7f2ec 100%)
        `,
        minHeight: "100vh",
      }}
      dir="rtl"
    >
      <Sidebar
        currentPage={currentPage}
        onChangePage={setCurrentPage}
        barberProfile={barberProfile}
        barberDisplayName={
          (barberProfile?.name || barberSession?.name || "").trim() || "Barber"
        }
        onOpenBarberProfile={openBarberProfileModal}
        onLogout={handleLogout}
      />
      <div
        className="dashboard-content-shell"
        style={{
          ...styles.content,
          opacity: pageAnimateIn ? 1 : 0,
          transform: pageAnimateIn ? "translateY(0)" : "translateY(18px)",
          transition: "opacity 0.55s ease, transform 0.55s ease",
        }}
      >
        <div style={styles.topWrapper}>
          {currentPage === "home" && !loading ? (
            <BarberPoleRefresh
              isRefreshing={isPremiumRefreshing}
              isSuccess={isPremiumRefreshSuccess}
              isCoolingDown={isPremiumRefreshCoolingDown}
              autoRefreshLabel="المزامنة التلقائية فعّالة"
              refreshingLabel="جاري تحديث البيانات..."
              successLabel="تمت المزامنة"
            />
          ) : null}

          {currentPage === "home" && !loading && (
            <div ref={setHomeTimelineRoot} style={styles.homeTimelineDock} />
          )}

          <div
            key={currentPage}
            style={{
              ...styles.headerCard,
              opacity: headerAnimateIn ? 1 : 0,
              transform: headerAnimateIn ? "translateY(0)" : "translateY(18px)",
              transition: "opacity 0.42s ease, transform 0.42s ease",
            }}
          >
            <div
              style={{
                ...styles.headerBadge,
                opacity: headerAnimateIn ? 1 : 0,
                transform: headerAnimateIn
                  ? "translateY(0)"
                  : "translateY(10px)",
                transition: "opacity 0.38s ease, transform 0.38s ease",
                transitionDelay: "0.06s",
              }}
            >
              <span style={styles.headerBadgeIcon}>
                <HeaderIcon size={15} strokeWidth={2.5} />
              </span>
              <span>{pageMeta.badge}</span>
            </div>

            <h1
              style={{
                ...styles.headerTitle,
                opacity: headerAnimateIn ? 1 : 0,
                transform: headerAnimateIn
                  ? "translateY(0)"
                  : "translateY(12px)",
                transition: "opacity 0.4s ease, transform 0.4s ease",
                transitionDelay: "0.12s",
              }}
            >
              {pageMeta.title}
            </h1>

            <div
              style={{
                ...styles.headerUnderline,
                opacity: headerAnimateIn ? 1 : 0,
                transform: headerAnimateIn ? "scaleX(1)" : "scaleX(0.5)",
                transition: "opacity 0.42s ease, transform 0.42s ease",
                transitionDelay: "0.16s",
              }}
            />

            <p
              style={{
                ...styles.headerSubtitle,
                opacity: headerAnimateIn ? 1 : 0,
                transform: headerAnimateIn
                  ? "translateY(0)"
                  : "translateY(12px)",
                transition: "opacity 0.42s ease, transform 0.42s ease",
                transitionDelay: "0.2s",
              }}
            >
              {pageMeta.subtitle}
            </p>
          </div>

          <main
            style={{
              ...styles.main,
              opacity: pageAnimateIn ? 1 : 0,
              transform: pageAnimateIn ? "translateY(0)" : "translateY(20px)",
              transition: "opacity 0.58s ease, transform 0.58s ease",
              transitionDelay: "0.15s",
            }}
          >
            {loading && currentPage === "home" && (
              <p style={styles.infoText}>جاري تحميل البيانات...</p>
            )}

            {!loading && errorMessage && (
              <p style={styles.errorText}>{errorMessage}</p>
            )}

            {!loading && currentPage === "home" && (
              <HomePage
                summary={summary}
                appointments={appointments}
                todayIsoDate={date}
                otherAppointments={otherAppointments}
                otherAppointmentsLoading={otherAppointmentsLoading}
                onUpdateStatus={updateAppointmentStatus}
                actionLoadingId={actionLoadingId}
                homeTimelineRoot={homeTimelineRoot}
              />
            )}

            {currentPage === "appointments" && (
              <AppointmentsPage
                appointments={appointments}
                otherAppointments={otherAppointments}
                otherAppointmentsLoading={otherAppointmentsLoading}
                onUpdateStatus={updateAppointmentStatus}
                actionLoadingId={actionLoadingId}
                serviceFilter={serviceFilter}
                onClearServiceFilter={() => setServiceFilter(null)}
                focusedAppointmentId={focusedAppointmentId}
                focusedNotificationType={focusedNotificationType}
                onDismissFocus={() => {
                  setFocusedAppointmentId(null);
                  setFocusedNotificationType(null);
                }}
              />
            )}

            {currentPage === "achievementsSummary" && (
              <AchievementsSummaryPage barberId={barberId} />
            )}

            {currentPage === "services" && (
              <ServicesPage
                services={services}
                loading={servicesLoading}
                onCreateService={handleCreateService}
                onUpdateService={handleUpdateService}
                onDeleteService={handleDeleteService}
                onViewLinkedAppointments={handleViewLinkedAppointments}
                actionLoadingId={serviceActionLoadingId}
              />
            )}

            {currentPage === "workingHours" && (
              <WorkingHoursPage
                workingHours={workingHours}
                loading={workingHoursLoading}
                onUpdateWorkingHours={handleUpdateWorkingHours}
                actionLoadingDay={workingHoursActionLoadingDay}
              />
            )}

            {currentPage === "closures" && (
              <ClosuresPage
                closures={closures}
                timeBlocks={timeBlocks}
                loading={closuresLoading}
                onCreateClosure={handleCreateClosure}
                onUpdateClosure={handleUpdateClosure}
                onDeleteClosure={handleDeleteClosure}
                onCreateTimeBlock={handleCreateTimeBlock}
                onUpdateTimeBlock={handleUpdateTimeBlock}
                onDeleteTimeBlock={handleDeleteTimeBlock}
                actionLoadingId={closureActionLoadingId}
                timeBlockActionLoadingId={timeBlockActionLoadingId}
              />
            )}

            {currentPage === "settings" && (
              <SettingsPage settings={settings} loading={settingsLoading} />
            )}
          </main>
        </div>
      </div>
      {barberProfileModalRendered && (
        <BarberProfileModal
          barberId={barberId}
          onClose={closeBarberProfileModal}
          presentationActive={barberProfileModalAnimIn}
          barberProfile={barberProfile}
          barberProfileLoading={barberProfileLoading}
          barberProfileSaving={barberProfileSaving}
          onSave={handleSaveBarberProfile}
          onUploadImage={handleUploadBarberProfileImage}
        />
      )}
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    fontFamily: '"Cairo", system-ui, -apple-system, "Segoe UI", sans-serif',
    color: "#1f1814",
    display: "flex",
    alignItems: "flex-start",
    gap: "0",
    flexWrap: "wrap",
  },

  content: {
    flex: 1,
    display: "flex",
    justifyContent: "center",
    padding: "20px",
    minWidth: "0",
  },

  topWrapper: {
    width: "100%",
    maxWidth: "1100px",
  },

  /** فتحة شريط المواعيد (موبايل) مباشرة تحت الهيدر وقبل بطاقة لوحة التحكم */
  homeTimelineDock: {
    width: "100%",
    marginTop: "-8px",
    marginBottom: "12px",
    paddingTop: "6px",
    boxSizing: "border-box",
  },

  headerCard: {
    background:
      "linear-gradient(135deg, #4e3428 0%, #6b3f2a 24%, #8f4e2c 52%, #b86a3d 78%, #c99062 100%)",
    color: "#fffbf7",
    borderRadius: "30px",
    padding: "30px",
    marginBottom: "20px",
    boxShadow:
      "0 22px 48px rgba(62, 38, 26, 0.22), inset 0 1px 0 rgba(255,255,255,0.12)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    overflow: "hidden",
    position: "relative",
  },

  headerTitle: {
    margin: 0,
    fontSize: "28px",
    fontWeight: 700,
    textAlign: "center",
    width: "100%",
  },

  headerSubtitle: {
    marginTop: "10px",
    opacity: 0.94,
    fontSize: "15px",
    textAlign: "center",
    width: "100%",
    lineHeight: 1.7,
  },

  headerBadge: {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    padding: "8px 14px",
    borderRadius: "999px",
    backgroundColor: "rgba(255,255,255,0.14)",
    color: "rgba(255,251,247,0.98)",
    fontSize: "12px",
    fontWeight: 600,
    marginBottom: "14px",
    backdropFilter: "blur(6px)",
    border: "1px solid rgba(255,230,210,0.22)",
  },

  headerBadgeIcon: {
    width: "26px",
    height: "26px",
    borderRadius: "999px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.12)",
    color: "#fffbf7",
    flexShrink: 0,
  },

  headerUnderline: {
    width: "88px",
    height: "4px",
    borderRadius: "999px",
    marginTop: "14px",
    background:
      "linear-gradient(90deg, rgba(255,220,200,0.35), rgba(255,248,240,0.95), rgba(255,220,200,0.35))",
    transformOrigin: "center",
  },

  main: {
    background: "linear-gradient(180deg, #ffffff 0%, #fdfcfa 100%)",
    borderRadius: "30px",
    padding: "24px",
    border: "1px solid rgba(74, 52, 40, 0.08)",
    boxShadow: "0 14px 36px rgba(44, 34, 28, 0.07)",
    width: "100%",
    boxSizing: "border-box",
  },

  infoText: {
    fontSize: "16px",
    color: "#4a4038",
  },

  errorText: {
    fontSize: "16px",
    color: "#b91c1c",
    fontWeight: "bold",
    margin: 0,
  },
};

export default App;
