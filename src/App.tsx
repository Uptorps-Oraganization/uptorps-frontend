import { Toaster } from "@/components/ui/sonner";
import LandingPage from "@/pages/LandingPage";
import { AdminActionLayout } from "@/pages/admin/AdminActionLayout";
import { AdminAnalytics } from "@/pages/admin/Analytics";
import { AdminDashboard } from "@/pages/admin/Dashboard";
import { AdminSettings } from "@/pages/admin/Settings";
import { AdminCourses } from "@/pages/admin/configurations/Courses";
import { AdminQuizzes } from "@/pages/admin/configurations/Quizzes";
import { AdminPayouts } from "@/pages/admin/finance/Payouts";
import { AdminRevenue } from "@/pages/admin/finance/Revenue";
import { LearnerReports } from "@/pages/admin/reports/LearnerReports";
import { TutorReports } from "@/pages/admin/reports/TutorReports";
import { AdminUserAccounts } from "@/pages/admin/useraccounts/UserAccounts";
import { AccountPasswordReset } from "@/pages/auth/AccountPasswordReset";
import { AccountReset } from "@/pages/auth/AccountReset";
import { AccountResetLinkSent } from "@/pages/auth/AccountResetLinkSent";
import { AuthLayout } from "@/pages/auth/AuthLayout";
import { SignIn } from "@/pages/auth/SignIn";
import { SignUp } from "@/pages/auth/SignUp";
import { VerificationConfirm } from "@/pages/auth/VerificationConfirm";
import { VerificationLinkSent } from "@/pages/auth/VerificationLinkSent";
import { AdminQuizQuestionsViewPage } from "@/pages/extras/admin/QuizQuestionsViewPage";
import { UserAccountActivity } from "@/pages/extras/admin/UserAccountActivity";
import { QuizFlowDisplay } from "@/pages/extras/learner/QuizFlowDisplay";
import { LearnerCourses } from "@/pages/learner/Courses";
import { LearnerDashboard } from "@/pages/learner/Dashboard";
import { LearnerActionLayout } from "@/pages/learner/LearnerActionLayout";
import { LearnerQuizzes } from "@/pages/learner/Quizzes";
import { LearnerReferrals } from "@/pages/learner/Referrals";
import { LearnerSettings } from "@/pages/learner/Settings";
import { LearnerWallet } from "@/pages/learner/Wallet";
import { TutorCourses } from "@/pages/tutor/Courses";
import { TutorDashboard } from "@/pages/tutor/Dashboard";
import { TutorQuizzes } from "@/pages/tutor/Quizzes";
import { TutorSettings } from "@/pages/tutor/Settings";
import { TutorActionLayout } from "@/pages/tutor/TutorActionLayout";
import { TutorWallet } from "@/pages/tutor/Wallet";
import { HashRouter, Navigate, Route, Routes } from "react-router";

function App() {
  return (
    <>
      <HashRouter>
        {/* <AuthInterceptorManager> */}
        <Routes>
          <Route index element={<LandingPage />} />

          <Route path="auth" element={<AuthLayout />}>
            {/* <Route element={<RememberAuthState />}> */}
            <Route path="signup" element={<SignUp />} />
            <Route path="signin" element={<SignIn />} />
            {/* </Route> */}

            <Route path="verificationemailsent" element={<VerificationLinkSent />} />
            <Route path="verifyemaillink/:token" element={<VerificationConfirm />} />
            <Route path="passwordreset" element={<AccountReset />} />
            <Route path="passwordreset/resetlinksent" element={<AccountResetLinkSent />} />
            <Route path="passwordreset/:resetlink" element={<AccountPasswordReset />} />
          </Route>

          <Route path="adminpage" element={<AdminActionLayout />}>
            <Route index element={<Navigate to="dashboard" replace />} />
            {/* <Route element={<ProtectedRoutes />}> */}
            <Route path="dashboard" element={<AdminDashboard />} />

            <Route path="accountmanagement" element={<AdminUserAccounts />} />

            <Route path="analytics" element={<AdminAnalytics />} />

            <Route path="configurations">
              <Route path="courses" element={<AdminCourses />} />
              <Route path="quizzes" element={<AdminQuizzes />} />
            </Route>

            <Route path="finance">
              <Route path="revenue" element={<AdminRevenue />} />
              <Route path="payouts" element={<AdminPayouts />} />
            </Route>

            <Route path="reports">
              <Route path="tutorreports" element={<TutorReports />} />
              <Route path="learnerreports" element={<LearnerReports />} />
            </Route>

            <Route path="settings" element={<AdminSettings />} />

            <Route path="extras">
              <Route path="activity/:userID" element={<UserAccountActivity />} />
              <Route path="quizzes/:quizID" element={<AdminQuizQuestionsViewPage />} />
            </Route>

            {/* </Route> */}
          </Route>

          <Route path="userpage">
            <Route index element={<Navigate to="/auth/signin" replace />} />

            <Route path="learneractionpage" element={<LearnerActionLayout />}>
              <Route index element={<Navigate to="dashboard" replace />} />

              {/* <Route element={<ProtectedRoutes />}> */}
              <Route path="dashboard" element={<LearnerDashboard />} />
              <Route path="courses" element={<LearnerCourses />} />
              <Route path="quizzes" element={<LearnerQuizzes />} />
              <Route path="referrals" element={<LearnerReferrals />} />
              <Route path="wallet" element={<LearnerWallet />} />
              <Route path="settings" element={<LearnerSettings />} />

              {/* </Route> */}
            </Route>

            <Route path="tutoractionpage" element={<TutorActionLayout />}>
              <Route index element={<Navigate to="dashboard" replace />} />

              {/* <Route element={<ProtectedRoutes />}> */}
              <Route path="dashboard" element={<TutorDashboard />} />
              <Route path="courses" element={<TutorCourses />} />
              <Route path="quizzes" element={<TutorQuizzes />} />
              <Route path="wallet" element={<TutorWallet />} />
              <Route path="settings" element={<TutorSettings />} />
              {/* </Route> */}
            </Route>

            <Route path="extras">
              <Route path="quizflow/:attemptID" element={<QuizFlowDisplay />} />
            </Route>
          </Route>
        </Routes>
        {/* </AuthInterceptorManager> */}
      </HashRouter>

      <Toaster position="bottom-right" />
    </>
  );
}

export default App;
