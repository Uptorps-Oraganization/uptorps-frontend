import type { LucideIcon } from "lucide-react";
import type { FieldErrors } from "react-hook-form";

export type Theme = "dark" | "light" | "system";

export type ThemeProviderProps = {
  children: React.ReactNode;
  defaultTheme?: Theme;
  storageKey?: string;
};

export type ThemeProviderStateType = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
};

export type AuthContextType = {
  currentUser: { uuid: string; email: string } | null;
  accessToken: string | null;
  isLoading: boolean;
  setAuthData: (authData: { user: AuthContextType["currentUser"]; access: string } | null) => void;
};

export type AuthResponse = {
  user: { uuid: string; email: string };
  access: string;
};

export type IconProps = {
  ref?: any;
  size?: number;
  color?: string;
  duration?: number;
  isAnimated?: boolean;
  className?: string;
};

export type AccountSelectType = {
  control: any;
  errors: FieldErrors;
};

export type TextInputType = {
  type: string;
  label: string;
  fieldname: string;
  fieldicon: React.ComponentType<IconProps>;
  register: any;
  placeholder: string;
  required?: boolean;
  errors: FieldErrors;
};

export type PassInputType = {
  label: string;
  fieldname: "password" | "confirmpassword" | "currentpassword" | "newpassword" | "confirmnewpassword";
  register: any;
  placeholder: string;
  required?: boolean;
  errors: FieldErrors;
};

export type FeatureDataType = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export type TestimonialDataType = {
  statement: string;
  user_name: string;
  user_type: string;
  ratings: number;
};

export type SidebarAccountHeaderType = {
  headerImgUrl: string;
  accountName: string;
  accountRole: string;
  accountType: "learner" | "tutor" | "admin";
};

export type NotificationSheetType = {
  isSheetOpen: boolean;
  setIsSheetOpen: (isSheetOpen: boolean) => void;
};

export type PageAccountHeaderType = {
  accountImgUrl: string;
  accountName: string;
  accountRole: string;
  notificationToggle?: (state: boolean) => void;
};

export type UserDetailTableRowType = {
  username: string;
  email: string;
  profileImgUrl: string;
  userType: "admin" | "tutor" | "learner";
  activeStatus: "active" | "inactive";
  dateJoined: string;
  lastDateActive: string;
};

export type QuizDetailTableRowType = {
  title: string;
  description: string;
  is_paid: boolean;
  date_created: string;
};

export type PayoutPendingTableRowType = {
  profileImgUrl: string;
  username: string;
  email: string;
  userType: "admin" | "tutor" | "learner";
  amount: number;
  method: "mobile_money" | "bank_transfer";
  date_created: string;
};

export type PayoutApprovalTableRowType = {
  profileImgUrl: string;
  username: string;
  email: string;
  userType: "admin" | "tutor" | "learner";
  amount: number;
  method: "mobile_money" | "bank_transfer";
  date_approved: string;
  payout_status: "success" | "failure";
};

export type QuizConfigType = "difficulty" | "level" | "programme" | "course";
export type QuizConfigUpdateStatusType = "success" | "failure" | null;

export type QuizConfigSelectionType = {
  label: string;
  name: QuizConfigType | "timing" | "cost_type";
  control: any;
};

export type QuizConfigSelectionProviderType = {
  selectedDifficulty: string;
  selectedLevel: string;
  selectedProgramme: string;

  setSelectedDifficulty: (selectedDifficulty: string) => void;
  setSelectedLevel: (selectedLevel: string) => void;
  setSelectedProgramme: (selectedProgramme: string) => void;
};

export type ConfigItemType = {
  name: string;
  type: QuizConfigType;
  description?: string;
};

export type QuizNCourseDialogType = {
  title: string;
  closeDialog: (state: boolean) => void;
};

export type ReferralLevelCardType = {
  level: number;
  refsCount: number;
  refsAmount: number;
};

export type AvailableQuizzesPanelType = {
  userSubcriptionType: "free" | "premium";
};
