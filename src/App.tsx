import { useState, useCallback, useEffect } from 'react';
import { Screen, WoundImage, PatientAnswers, WoundType } from './types';
import { HomeScreen } from './screens/HomeScreen';
import { UploadScreen } from './screens/UploadScreen';
import { QuestionsScreen } from './screens/QuestionsScreen';
import { PreviewScreen } from './screens/PreviewScreen';
import { ProgressScreen } from './screens/ProgressScreen';
import { CareAdviceScreen } from './screens/CareAdviceScreen';
import { HistoryScreen } from './screens/HistoryScreen';
import { FAQScreen } from './screens/FAQScreen';
import { AIAssistanceScreen } from './screens/AIAssistanceScreen';
import { WoundTypesScreen } from './screens/WoundTypesScreen';
import { WoundDetailScreen } from './screens/WoundDetailScreen';
import { VisualLibraryScreen } from './screens/VisualLibraryScreen';
import { HealingLevelsScreen } from './screens/HealingLevelsScreen';
import { DailyTipsScreen } from './screens/DailyTipsScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { WoundProgressScreen } from './screens/WoundProgressScreen';
import { OnboardingScreen } from './screens/OnboardingScreen';
import { LoginScreen } from './screens/LoginScreen';
import { SignUpScreen } from './screens/SignUpScreen';
import { OTPVerificationScreen } from './screens/OTPVerificationScreen';
import { ForgotPasswordScreen } from './screens/ForgotPasswordScreen';
import { AnalysisProvider, useAnalysis } from './context/AnalysisContext';
import { AppSettingsProvider, useAppSettings } from './context/AppSettingsContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { woundAnalysisService, CareRecommendation } from './services/WoundAnalysisService';
import { NotificationSettingsScreen } from './screens/NotificationSettingsScreen';
import { HelpSupportScreen } from './screens/HelpSupportScreen';
import { LegalScreen } from './screens/LegalScreen';
import { App as CapacitorApp } from '@capacitor/app';
import { StatusBar, Style } from '@capacitor/status-bar';
import { MainLayout } from './components/MainLayout';
import { AlertBanner } from './components/AlertBanner';
import { notificationService } from './services/NotificationService';
import { Capacitor } from '@capacitor/core';

// Onboarding helper functions
const hasSeenOnboarding = (): boolean => {
  return localStorage.getItem('hasSeenOnboarding') === 'true';
};

const markOnboardingSeen = () => {
  localStorage.setItem('hasSeenOnboarding', 'true');
};

const resetOnboarding = () => {
  localStorage.removeItem('hasSeenOnboarding');
};

function AppContent() {
  const { user, isAuthenticated, isLoading, logout } = useAuth();
  const { settings, profileImage, setProfileImage } = useAppSettings();
  const [hasOnboarded, setHasOnboarded] = useState(hasSeenOnboarding);

  // Sync backend profile image to local state
  useEffect(() => {
    if (user?.profileImage && user.profileImage !== profileImage) {
      setProfileImage(user.profileImage);
    }
  }, [user?.profileImage, profileImage, setProfileImage]);

  // ── Configure Status Bar for Full-Frame ──────────────────────────────
  useEffect(() => {
    if (Capacitor.isNativePlatform()) {
      StatusBar.setOverlaysWebView({ overlay: true });
      StatusBar.setStyle({ style: Style.Dark });
    }
  }, []);

  // ── Initialise notification service once on mount ──────────────────────
  useEffect(() => {
    notificationService.init();
  }, []);

  // ── Check scan reminder whenever user logs in / app reopens ───────────
  useEffect(() => {
    if (isAuthenticated) {
      notificationService.checkScanReminder(settings.notifications.progressReminders);
    }
  }, [isAuthenticated, settings.notifications.progressReminders]);

  // ── Sync daily-tip schedule when setting changes ───────────────────────
  useEffect(() => {
    notificationService.scheduleDailyTipNotif(settings.notifications.dailyTips);
  }, [settings.notifications.dailyTips]);

  // Determine initial screen based on auth state & onboarding
  const getInitialScreen = (): Screen => {
    if (!hasSeenOnboarding()) return 'onboarding';
    if (!isAuthenticated) return 'login';
    return 'home';
  };

  const [currentScreen, setCurrentScreen] = useState<Screen>(getInitialScreen);
  const [history, setHistory] = useState<Screen[]>([]);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [patientAnswers, setPatientAnswers] = useState<PatientAnswers | null>(null);
  const [selectedWoundType, setSelectedWoundType] = useState<WoundType | null>(null);
  const [selectedWoundForProgress, setSelectedWoundForProgress] = useState<WoundImage | null>(null);
  const [careRecommendations, setCareRecommendations] = useState<CareRecommendation[]>([]);
  const [otpEmail, setOtpEmail] = useState<string>('');
  const [otpInitialMessage, setOtpInitialMessage] = useState<string | undefined>();
  const [legalType, setLegalType] = useState<'privacy' | 'terms'>('privacy');

  const {
    woundHistory,
    currentAnalysis,
    setCurrentAnalysis,
    setCurrentImage,
    saveToHistory,
    confirmReport,
    persistAdjustedAnalysis
  } = useAnalysis();

  // Convert context wound history to WoundImage format for components
  const convertedHistory: WoundImage[] = woundHistory.map(w => ({
    id: w.id,
    url: w.imageData,
    date: new Date(w.timestamp),
    status: w.analysis.riskLevel,
    healingStage: w.analysis.healingStage,
    analysis: w.analysis,
    notes: w.notes,
  }));

  const navigate = useCallback((screen: Screen, options?: { replace?: boolean }) => {
    // Basic routing for legal screen types
    let targetScreen = screen;
    if (screen.startsWith('legal-')) {
      const type = screen.split('-')[1] as 'privacy' | 'terms';
      setLegalType(type);
      targetScreen = 'legal';
    }

    if (!options?.replace) {
      setHistory(prev => [...prev, currentScreen]);
    }
    setCurrentScreen(targetScreen);
  }, [currentScreen]);

  const goBack = useCallback(() => {
    if (history.length > 0) {
      const newHistory = [...history];
      const previousScreen = newHistory.pop();
      if (previousScreen) {
        setHistory(newHistory);
        setCurrentScreen(previousScreen);
      }
    } else {
      // Exit app if on home/login and no history
      if (['home', 'login'].includes(currentScreen)) {
        CapacitorApp.exitApp();
      }
    }
  }, [history, currentScreen]);

  // Handle hardware back button
  useEffect(() => {
    const backListener = CapacitorApp.addListener('backButton', () => {
      goBack();
    });

    return () => {
      backListener.then(l => l.remove());
    };
  }, [goBack]);

  // Auth handlers
  const handleLogout = useCallback(async () => {
    await logout();
    resetOnboarding();
    setHasOnboarded(false);
    navigate('onboarding', { replace: true });
    setHistory([]); // Clear history on logout
  }, [logout, navigate]);
  // Handle onboarding completion
  const handleOnboardingComplete = useCallback(() => {
    markOnboardingSeen();
    setHasOnboarded(true);
    navigate('login', { replace: true });
  }, [navigate]);


  // Redirect to login if not authenticated (and not on auth screens)
  useEffect(() => {
    if (!isLoading && !isAuthenticated && !hasOnboarded) {
      if (!['onboarding', 'login', 'signup', 'forgot-password'].includes(currentScreen)) {
        navigate('login', { replace: true });
      }
    }
  }, [isAuthenticated, isLoading, currentScreen, hasOnboarded, navigate]);

  const handleImageUpload = useCallback((imageUrl: string) => {
    setUploadedImage(imageUrl);
    setCurrentImage(imageUrl);
  }, [setCurrentImage]);

  const handleAnswersSubmit = useCallback(async (answers: PatientAnswers) => {
    setPatientAnswers(answers);

    // If we have an image, perform full analysis
    if (uploadedImage && currentAnalysis) {
      let analysisToUse = currentAnalysis;

      // 1. Fetch Personalized Recommendations from Backend
      try {
        const personalized = await woundAnalysisService.getPersonalizedRecommendations(currentAnalysis, answers);

        if (personalized && personalized.success) {
          // 2. Merge new data into analysis
          const backendRisk = personalized.risk_level || 'Normal';
          let mappedRisk: 'normal' | 'warning' | 'infected' | 'critical' = 'normal';

          if (backendRisk.includes('Critical')) mappedRisk = 'critical';
          else if (backendRisk.includes('High') || backendRisk.includes('Infected')) mappedRisk = 'infected';
          else if (backendRisk.includes('Moderate')) mappedRisk = 'warning';

          const finalHealth = personalized.severity_score !== undefined
            ? Math.round(personalized.severity_score)
            : currentAnalysis.overallHealth;

          analysisToUse = {
            ...currentAnalysis,
            riskLevel: mappedRisk,
            overallHealth: finalHealth,
            healingScore: finalHealth,
            backendResults: {
              ...currentAnalysis.backendResults,
              recommendation: personalized.recommendation,
              raw_risk: personalized.risk_level
            },
            detectedFeatures: [
              ...currentAnalysis.detectedFeatures.filter(f => !f.startsWith('Risk:')),
              `Risk: ${personalized.risk_level} (Symptom Adjusted)`
            ]
          };

          // Update context
          setCurrentAnalysis(analysisToUse);

          // PERSIST: Save the symptomatic-adjusted analysis back to the backend
          const woundId = currentAnalysis.backendResults.upload?.wound_id;
          if (woundId) {
            await persistAdjustedAnalysis(woundId, analysisToUse);
          }

          // ── FIRE NOTIFICATION based on final risk ──────────────────────
          const nextScanHours = mappedRisk === 'critical' ? 6
            : mappedRisk === 'infected' ? 12
              : mappedRisk === 'warning' ? 24
                : 48;
          notificationService.onAnalysisComplete(
            mappedRisk,
            finalHealth,
            nextScanHours,
            settings.notifications.push
          );
          notificationService.recordScan(mappedRisk);
        }
      } catch (e) {
        console.error("Error fetching personalized recs:", e);
      }

      // 3. Generate local care cards (now using updated backend data)
      const recs = woundAnalysisService.generateCareRecommendations(analysisToUse, answers);
      setCareRecommendations(recs);

    }

    navigate('preview');
  }, [navigate, uploadedImage, currentAnalysis, woundHistory, settings.notifications.push]);

  const handleAddToHistory = useCallback(async () => {
    await confirmReport();
  }, [confirmReport]);

  const handleSelectWoundType = useCallback((woundType: WoundType) => {
    setSelectedWoundType(woundType);
    navigate('wound-detail');
  }, [navigate]);

  const handleSelectWound = useCallback((wound: WoundImage) => {
    setSelectedWoundForProgress(wound);
    navigate('wound-progress');
  }, [navigate]);

  const handleAddNewScan = useCallback(async (_newImage: WoundImage) => {
    // Refresh history to reflect the newly added scan
    saveToHistory();
  }, [saveToHistory]);

  const renderScreenContent = () => {
    switch (currentScreen) {
      case 'onboarding':
        return <OnboardingScreen onComplete={handleOnboardingComplete} />;
      case 'login':
        return <LoginScreen onNavigate={navigate} />;
      case 'signup':
        return (
          <SignUpScreen
            onNavigate={navigate}
            onSignupSuccess={(email, message) => {
              setOtpEmail(email);
              setOtpInitialMessage(message);
              navigate('otp-verify');
            }}
          />
        );
      case 'otp-verify':
        return (
          <OTPVerificationScreen
            email={otpEmail}
            initialMessage={otpInitialMessage}
            onNavigate={navigate}
            onVerified={() => navigate('login', { replace: true })}
          />
        );
      case 'forgot-password':
        return <ForgotPasswordScreen onNavigate={navigate} />;
      case 'home':
        return <HomeScreen onNavigate={navigate} />;
      case 'upload':
        return (
          <UploadScreen
            onNavigate={navigate}
            onImageUpload={handleImageUpload}
            uploadedImage={uploadedImage}
          />
        );
      case 'questions':
        return (
          <QuestionsScreen
            onNavigate={navigate}
            onSubmit={handleAnswersSubmit}
          />
        );
      case 'preview':
        return (
          <PreviewScreen
            onNavigate={navigate}
            currentImage={uploadedImage}
            analysis={currentAnalysis}
          />
        );
      case 'progress':
        return (
          <ProgressScreen
            onNavigate={navigate}
            patientAnswers={patientAnswers}
            analysis={currentAnalysis}
          />
        );
      case 'advice':
        return (
          <CareAdviceScreen
            onNavigate={navigate}
            patientAnswers={patientAnswers}
            onSaveToHistory={handleAddToHistory}
            analysis={currentAnalysis}
            recommendations={careRecommendations}
          />
        );
      case 'history':
        return (
          <HistoryScreen
            onNavigate={navigate}
            onGoBack={goBack}
            history={convertedHistory}
            onSelectWound={handleSelectWound}
          />
        );
      case 'wound-progress':
        return (
          <WoundProgressScreen
            onNavigate={navigate}
            onGoBack={goBack}
            woundHistory={convertedHistory}
            onAddNewScan={handleAddNewScan}
            selectedWound={selectedWoundForProgress}
          />
        );
      case 'chat':
        return <AIAssistanceScreen onNavigate={navigate} />;
      case 'faqs':
        return <FAQScreen onNavigate={navigate} />;
      case 'wound-types':
        return (
          <WoundTypesScreen
            onNavigate={navigate}
            onSelectType={handleSelectWoundType}
          />
        );
      case 'wound-detail':
        return (
          <WoundDetailScreen
            onNavigate={navigate}
            woundType={selectedWoundType}
          />
        );
      case 'visual-library':
        return <VisualLibraryScreen onNavigate={navigate} />;
      case 'healing-levels':
        return <HealingLevelsScreen onNavigate={navigate} />;
      case 'daily-tips':
        return <DailyTipsScreen onNavigate={navigate} />;
      case 'profile':
        return (
          <ProfileScreen
            onNavigate={navigate}
            onLogout={handleLogout}
            currentUser={user}
          />
        );
      case 'notification-settings':
        return <NotificationSettingsScreen onNavigate={navigate} />;
      case 'help-support':
        return <HelpSupportScreen onNavigate={navigate} />;
      case 'legal':
        return <LegalScreen onNavigate={navigate} type={legalType} />;
      default:
        return <HomeScreen onNavigate={navigate} />;
    }
  };

  // Show splash screen only during initial loading
  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-[#050B14] flex flex-col items-center justify-center transition-all duration-500 z-[9999]">
         <div className="w-20 h-20 bg-primary-600/10 rounded-2xl flex items-center justify-center border border-primary-500/30 shadow-[0_0_30px_rgba(59,130,246,0.2)] animate-pulse relative">
            <div className="absolute inset-0 rounded-2xl border border-cyan-400/30 animate-[ping_3s_ease-in-out_infinite]" />
            <div className="w-10 h-10 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin" />
         </div>
         <h1 className="text-2xl font-bold text-white tracking-tight mt-6 font-display animate-pulse drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]">SurgiAI</h1>
         <p className="text-[10px] font-medium text-slate-400 uppercase tracking-widest mt-2 animate-pulse">Initializing Core Systems...</p>
         
         <div className="absolute bottom-12 flex flex-col items-center gap-2 pt-6 opacity-30">
            <div className="flex items-center gap-3">
               <div className="h-px w-6 bg-slate-500" />
               <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.3em]">Institutional Technology</p>
               <div className="h-px w-6 bg-slate-500" />
            </div>
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
              Powered by <span className="text-white border-b border-white">SIMATS Engineering</span>
            </p>
         </div>
      </div>
    );
  }

  const isAuthScreen = ['onboarding', 'login', 'signup', 'otp-verify', 'forgot-password'].includes(currentScreen);

  return (
    <div className="min-h-screen transition-colors duration-200">
      <AlertBanner />
      {isAuthScreen ? (
        renderScreenContent()
      ) : (
        <MainLayout currentScreen={currentScreen} onNavigate={navigate}>
          {renderScreenContent()}
        </MainLayout>
      )}
    </div>
  );
}

function AppWrapper() {
  const { user } = useAuth();
  // Using user.id as key forces AnalysisProvider to unmount and remount on login/logout,
  // completely clearing the previous user's state and triggering a fresh data fetch.
  return (
    <AnalysisProvider key={user?.id || 'guest'}>
      <AppContent />
    </AnalysisProvider>
  );
}

export function App() {
  return (
    <AppSettingsProvider>
      <AuthProvider>
        <AppWrapper />
      </AuthProvider>
    </AppSettingsProvider>
  );
}
