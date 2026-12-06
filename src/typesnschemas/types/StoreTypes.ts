export type HomeStoreType = {
  testimonialIndex: number;
  subscribeLoadingState: boolean;
  setTestimonialIndex: (position: number) => void;
  prevTestimonial: () => void;
  nextTestimonial: () => void;
  setSubscribeLoadingState: () => void;
};

export type AuthStoreType = {
  authLoadingState: boolean;
  mailLoadingState: boolean;
  verificationLoadingState: boolean;
  passwordResetLoadingState: boolean;

  setAuthLoadingState: () => void;
  setMailLoadingState: () => void;
  setVerificationLoadingState: () => void;
  setPasswordResetLoadingState: () => void;

  clearAuthState: () => void;
};

export type AccountStoreType = {
  suspendAccountOpen: boolean;
  deleteAccoutOpen: boolean;
  sendEmailOpen: boolean;

  setSuspendAccountOpen: () => void;
  setDeleteAccoutOpen: () => void;
  setSendEmailOpen: () => void;

  resetAccountStoreState: () => void;
};

export type SettingsStoreType = {
  showTwoFactorAuthSetupDialog: boolean;
  setShowTwoFactorAuthSetupDialog: () => void;

  resetSettingsStoreState: () => void;
};

export type QuizPageStoreType = {
  quizCreationDialogOpen: boolean;
  quizDetailDialogOpen: boolean;
  quizEditDialogOpen: boolean;
  quizDeletionDialogOpen: boolean;

  setQuizCreationDialogOpen: () => void;
  setQuizDetailDialogOpen: () => void;
  setQuizEditDialogOpen: () => void;
  setQuizDeletionDialogOpen: () => void;

  resetQuizPageStoreState: () => void;
};

export type PayoutPendingStoreType = {
  showApprovePayoutDialog: boolean;
  showRejectPayoutDialog: boolean;

  setShowApprovePayoutDialog: () => void;
  setShowRejectPayoutDialog: () => void;

  resetPendingPayoutStoreState: () => void;
};

export type PayoutApprovalStoreType = {
  showApprovedPayoutDetailsDialog: boolean;
  showApprovedPayoutRetryDialog: boolean;

  setShowApprovedPayoutDetailsDialog: () => void;
  setShowApprovedPayoutRetryDialog: () => void;

  resetApprovalPayoutStoreState: () => void;
};

export type LearnerQuizStoreType = {
  randomquizDialogShow: boolean;

  setRandomQuizDialogShow: () => void;

  resetLearnerQuizStore: () => void;
};
