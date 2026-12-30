import { Toaster } from "@/components/ui/sonner";
import LandingPage from "@/pages/LandingPage";
import { AdminUserAccounts } from "@/pages/admin/Accounts";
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
import { AuthLayout } from "@/pages/auth/AuthLayout";
import { EmailVerificationConfirm } from "@/pages/auth/EmailVerificationConfirm";
import { EmailVerificationLinkSent } from "@/pages/auth/EmailVerificationLinkSent";
import { ForgotAccountPassword } from "@/pages/auth/ForgotAccountPassword";
import { PasswordResetLinkSent } from "@/pages/auth/PasswordResetLinkSent";
import { ResetAccountPassword } from "@/pages/auth/ResetAccountPassword";
import { SignIn } from "@/pages/auth/SignIn";
import { SignUp } from "@/pages/auth/SignUp";
import { AdminQuizQuestionsViewPage } from "@/pages/extras/admin/QuizQuestionsViewPage";
import { UserAccountActivity } from "@/pages/extras/admin/UserAccountActivity";
import { QuizFlowDisplay } from "@/pages/extras/learner/QuizFlowDisplay";
import { LearnerCourses } from "@/pages/student/Courses";
import { LearnerDashboard } from "@/pages/student/Dashboard";
import { LearnerActionLayout } from "@/pages/student/LearnerActionLayout";
import { LearnerQuizzes } from "@/pages/student/Quizzes";
import { LearnerReferrals } from "@/pages/student/Referrals";
import { LearnerSettings } from "@/pages/student/Settings";
import { LearnerWallet } from "@/pages/student/Wallet";
import { TutorCourses } from "@/pages/teacher/Courses";
import { TutorDashboard } from "@/pages/teacher/Dashboard";
import { TutorQuizzes } from "@/pages/teacher/Quizzes";
import { TutorSettings } from "@/pages/teacher/Settings";
import { TutorActionLayout } from "@/pages/teacher/TutorActionLayout";
import { TutorWallet } from "@/pages/teacher/Wallet";
import { HashRouter, Navigate, Route, Routes } from "react-router";
import { ProtectedRoutes } from "./components/PageComponents/auth/ProtectedRoutes";
import { RememberAuthState } from "./components/PageComponents/auth/RememberAuthState";
import { RemoveTrailingSlash } from "./components/PageComponents/sharedcomponents/RemoveTrailingSlash";

function App() {
  return (
    <>
      <HashRouter>
        <RemoveTrailingSlash>
          <Routes>
            <Route index element={<LandingPage />} />

            <Route path="auth" element={<AuthLayout />}>
              <Route element={<RememberAuthState />}>
                <Route path="signin" element={<SignIn />} />
                <Route path="signup" element={<SignUp />} />
              </Route>

              <Route path="emailverificationlinksent" element={<EmailVerificationLinkSent />} />
              <Route path="emailverificationconfirm" element={<EmailVerificationConfirm />} />

              <Route path="forgotaccountpassword" element={<ForgotAccountPassword />} />
              <Route path="passwordresetlinksent" element={<PasswordResetLinkSent />} />
              <Route path="resetaccountpassword" element={<ResetAccountPassword />} />
            </Route>

            <Route path="adminpage" element={<AdminActionLayout />}>
              <Route index element={<Navigate to="dashboard" replace />} />

              <Route element={<ProtectedRoutes />}>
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
              </Route>
            </Route>

            <Route path="userpage">
              <Route index element={<Navigate to="/auth/signin" replace />} />

              <Route path="learneractionpage" element={<LearnerActionLayout />}>
                <Route index element={<Navigate to="dashboard" replace />} />

                <Route element={<ProtectedRoutes />}>
                  <Route path="dashboard" element={<LearnerDashboard />} />
                  <Route path="courses" element={<LearnerCourses />} />
                  <Route path="quizzes" element={<LearnerQuizzes />} />
                  <Route path="referrals" element={<LearnerReferrals />} />
                  <Route path="wallet" element={<LearnerWallet />} />
                  <Route path="settings" element={<LearnerSettings />} />
                </Route>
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
        </RemoveTrailingSlash>
      </HashRouter>

      <Toaster position="bottom-right" />
    </>
  );
}

export default App;
