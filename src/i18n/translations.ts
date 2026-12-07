import type { Language } from '../types';

export const LANGUAGE_NAMES: Record<Language, string> = {
  mr: 'मराठी',
  hi: 'हिंदी',
  en: 'English',
};

export interface TranslationDict {
  brandName: string;
  tagline: string;
  gandhiQuote: string;
  gandhiAttribution: string;
  navDashboard: string;
  navDiscussions: string;
  navComplaints: string;
  navPlantDoctor: string;
  navGoogleMaps: string;
  navAdmin: string;
  loginBtn: string;
  logoutBtn: string;
  accountBtn: string;
  welcomeFarmer: string;
  heroTitle: string;
  heroSubtitle: string;
  threePillarsTitle: string;
  openSection: string;
  pillarDiscussionTitle: string;
  pillarDiscussionDesc: string;
  pillarComplaintTitle: string;
  pillarComplaintDesc: string;
  pillarDoctorTitle: string;
  pillarDoctorDesc: string;
  announcementsHeading: string;
  announcementsSub: string;
  categoryAll: string;
  categoryAnnouncement: string;
  categoryEducation: string;
  categoryScheme: string;
  mediaHeading: string;
  mediaSub: string;
  noAnnouncements: string;
  noMedia: string;
  // Discussions
  discussionsTitle: string;
  discussionsSubtitle: string;
  totalPosts: string;
  totalComments: string;
  totalReplies: string;
  askQuestionTitle: string;
  questionTitleLabel: string;
  questionTitlePlaceholder: string;
  questionBodyLabel: string;
  questionBodyPlaceholder: string;
  cropCategoryLabel: string;
  publishPostBtn: string;
  loginToPostHint: string;
  writeCommentPlaceholder: string;
  writeReplyPlaceholder: string;
  commentBtn: string;
  replyBtn: string;
  sendReplyBtn: string;
  cancelBtn: string;
  deleteBtn: string;
  noPosts: string;
  cropGeneral: string;
  cropCotton: string;
  cropSoybean: string;
  cropSugarcane: string;
  cropWheat: string;
  cropVegetables: string;
  cropRice: string;
  // Complaints
  complaintsTitle: string;
  complaintsSubtitle: string;
  submitComplaintTitle: string;
  complaintTitleLabel: string;
  complaintTitlePlaceholder: string;
  complaintVillageLabel: string;
  complaintDescLabel: string;
  complaintDescPlaceholder: string;
  complaintPhotoLabel: string;
  uploadPhotoBtn: string;
  submitComplaintBtn: string;
  statusAll: string;
  statusPending: string;
  statusInProgress: string;
  statusResolved: string;
  adminNoteLabel: string;
  noComplaints: string;
  loginToComplainHint: string;
  // Plant Doctor
  plantDoctorTitle: string;
  plantDoctorSubtitle: string;
  farmerChatProfile: string;
  clearChatBtn: string;
  uploadLeafBtn: string;
  scanCameraBtn: string;
  capturePhotoBtn: string;
  closeCameraBtn: string;
  askDoctorPlaceholder: string;
  sendBtn: string;
  thinkingLabel: string;
  loginForDoctorTitle: string;
  loginForDoctorDesc: string;
  quickPromptYellow: string;
  quickPromptPests: string;
  quickPromptSoil: string;
  quickPromptWater: string;
  suggestedQuestionsTitle: string;
  optionalPhotoHint: string;
  followUpTitle: string;
  followUpCropAge: string;
  followUpSoilType: string;
  followUpSendPhoto: string;
  followUpOrganicOnly: string;
  // Auth
  authModalTitle: string;
  tabFarmerLogin: string;
  tabFarmerRegister: string;
  tabAdminLogin: string;
  fullNameLabel: string;
  mobileLabel: string;
  villageLabel: string;
  districtLabel: string;
  stateLabel: string;
  passwordLabel: string;
  signInBtn: string;
  createAccountBtn: string;
  orContinueGoogle: string;
  googleSignInBtn: string;
  adminIdentifierLabel: string;
  adminPasscodeLabel: string;
  adminLoginBtn: string;
  adminClaimTitle: string;
  adminClaimDesc: string;
  adminClaimBtn: string;
  adminNoteGoogle: string;
  completeProfileTitle: string;
  completeProfileDesc: string;
  saveProfileBtn: string;
  // Admin Dashboard
  adminTitle: string;
  adminSubtitle: string;
  statFarmers: string;
  statPosts: string;
  statComplaints: string;
  statAnnouncements: string;
  adminTabComplaints: string;
  adminTabAnnouncements: string;
  adminTabMedia: string;
  adminTabDiscussions: string;
  adminTabUsers: string;
  updateStatusBtn: string;
  publishAnnouncementTitle: string;
  editAnnouncementTitle: string;
  announcementTitleLabel: string;
  announcementBodyLabel: string;
  announcementCategoryLabel: string;
  saveAnnouncementBtn: string;
  uploadMediaTitle: string;
  mediaTitleLabel: string;
  mediaDescLabel: string;
  mediaTypeLabel: string;
  mediaTypeImage: string;
  mediaTypeVideo: string;
  mediaFileLabel: string;
  publishMediaBtn: string;
  registeredFarmersTitle: string;
  joinedLabel: string;
  roleAdminLabel: string;
  roleFarmerLabel: string;
  loadingText: string;
  // Farming Video Corner (MP4)
  farmingVideosTitle: string;
  farmingVideosSub: string;
  noVideosYet: string;
  adminTabVideos: string;
  uploadMp4Title: string;
  editVideoTitle: string;
  videoTitleLabel: string;
  videoDescLabel: string;
  videoCropNameLabel: string;
  videoCategoryLabel: string;
  selectMp4Label: string;
  publishVideoBtn: string;
  saveVideoChangesBtn: string;
  catCropCare: string;
  catOrganicFarming: string;
  catIrrigation: string;
  catFertilizers: string;
  catPestControl: string;
  catModernFarming: string;
  // External AI Link Management
  adminTabAiLink: string;
  manageAiLinkTitle: string;
  manageAiLinkDesc: string;
  aiUrlInputLabel: string;
  currentSavedAiUrlLabel: string;
  saveAiLinkBtn: string;
  updateAiLinkBtn: string;
  aiLinkSavedMsg: string;
  aiLinkUpdatedMsg: string;
  openExternalAiLabel: string;
  // Google Maps Integration
  selectLocationOnMapsBtn: string;
  changeLocationOnMapsBtn: string;
  mapPickerTitle: string;
  mapPickerSubtitle: string;
  mapSearchPlaceholder: string;
  useCurrentLocationBtn: string;
  confirmLocationBtn: string;
  locationRequiredError: string;
  locationConfirmedLabel: string;
  coordinatesLabel: string;
  tapMapHint: string;
  detectingAddressLabel: string;
  // Live Weather Radar (Zoom Earth)
  liveWeatherRadarTitle: string;
  liveWeatherRadarDesc: string;
  openWeatherRadarBtn: string;
  // User Dashboard Google Maps Card & Admin User Locations Map
  googleMapsCardDesc: string;
  openGoogleMapsBtn: string;
  adminTabUserLocations: string;
  allUsersLocationsTitle: string;
  allUsersLocationsDesc: string;
  filterByDistrictLabel: string;
  filterByVillageLabel: string;
  allDistrictsOption: string;
  allVillagesOption: string;
  mappedLocationsCountLabel: string;
  villageDistributionTitle: string;
  noMappedUsersMessage: string;
  // Legends of Agriculture & Rural Development
  navLegends: string;
  legendsSectionTitleEn: string;
  legendsSectionTitleLocal: string;
  legendsSectionSubtitle: string;
  legendsFeaturedLabel: string;
  readFullBiographyBtn: string;
  backToLegendsBtn: string;
  otherLegendsHeading: string;
  bioBackgroundTitle: string;
  bioEducationCareerTitle: string;
  bioMajorAchievementsTitle: string;
  bioAgricultureContribTitle: string;
  bioRuralDevContribTitle: string;
  bioSchemesInitiativesTitle: string;
  bioTimelineTitle: string;
  bioLegacyLessonsTitle: string;
  bioSourcesTitle: string;
  adminTabLegends: string;
  adminLegendsTitle: string;
  adminLegendsDesc: string;
  addNewLegendBtn: string;
  editLegendTitle: string;
  createLegendTitle: string;
  uploadLegendPhotoLabel: string;
  legendFeaturedToggleLabel: string;
  legendPublishedToggleLabel: string;
  legendPublishedBadge: string;
  legendDraftBadge: string;
  legendSortOrderLabel: string;
  saveLegendBtn: string;
  cancelEditBtn: string;
  legendNameLabel: string;
  legendTitleLabel: string;
  legendEraLabel: string;
  legendShortIntroLabel: string;
  legendAchievementsHint: string;
  legendTimelineHint: string;
  addMilestoneBtn: string;
  milestoneYearLabel: string;
  milestoneTitleLabel: string;
  milestoneDescLabel: string;
  publishBtn: string;
  unpublishBtn: string;
  deleteConfirmLegend: string;
  // Soil Doctor AI (External Link & Dashboard Card)
  navSoilDoctor: string;
  soilDoctorCardTitle: string;
  soilDoctorCardDesc: string;
  openSoilDoctorBtn: string;
  // Crop Profit Calculator
  navCropProfit: string;
  cropProfitTitle: string;
  cropProfitSubtitle: string;
  cropProfitDashboardDesc: string;
  openCropProfitBtn: string;
  cpTabCalculator: string;
  cpTabSavedCompare: string;
  cpPrivacyNotice: string;
  cpLoginToSaveHint: string;
  cpSectionFarmerDetails: string;
  cpFarmerNameLabel: string;
  cpVillageLabel: string;
  cpDistrictLabel: string;
  cpCropNameLabel: string;
  cpCropNamePlaceholder: string;
  cpSeasonLabel: string;
  cpSeasonKharif: string;
  cpSeasonRabi: string;
  cpSeasonSummer: string;
  cpSeasonAnnual: string;
  cpLandAreaLabel: string;
  cpLandUnitAcre: string;
  cpLandUnitHectare: string;
  cpLandUnitGuntha: string;
  cpStartDateLabel: string;
  cpHarvestDateLabel: string;
  cpSectionExpenses: string;
  cpExpenseCategoryLabel: string;
  cpCustomExpenseNameLabel: string;
  cpCustomExpensePlaceholder: string;
  cpExpenseDateLabel: string;
  cpExpenseAmountLabel: string;
  cpExpenseNoteLabel: string;
  cpAddExpenseBtn: string;
  cpQuickAddHint: string;
  cpRunningExpensesLabel: string;
  cpNoExpensesYet: string;
  cpExpSeeds: string;
  cpExpFertilizers: string;
  cpExpPesticides: string;
  cpExpLabour: string;
  cpExpTractor: string;
  cpExpDiesel: string;
  cpExpElectricity: string;
  cpExpIrrigation: string;
  cpExpLandPrep: string;
  cpExpTransport: string;
  cpExpPackaging: string;
  cpExpStorage: string;
  cpExpLandRent: string;
  cpExpLoanInterest: string;
  cpExpOther: string;
  cpExpCustom: string;
  cpSectionIncome: string;
  cpHarvestedQtyLabel: string;
  cpHarvestUnitLabel: string;
  cpUnitKg: string;
  cpUnitQuintal: string;
  cpUnitTonne: string;
  cpSalesTitle: string;
  cpSaleDateLabel: string;
  cpSaleQtyLabel: string;
  cpSaleUnitLabel: string;
  cpSalePricePerUnitLabel: string;
  cpSaleTotalLabel: string;
  cpSaleNoteLabel: string;
  cpAddSaleBtn: string;
  cpAdditionalIncomeLabel: string;
  cpAdditionalIncomeNoteLabel: string;
  cpRunningIncomeLabel: string;
  cpOversoldWarning: string;
  cpReportHeading: string;
  cpProfitBannerTitle: string;
  cpLossBannerTitle: string;
  cpBreakEvenBannerTitle: string;
  cpTotalExpensesLabel: string;
  cpTotalIncomeLabel: string;
  cpCropSalesIncomeLabel: string;
  cpNetProfitLossLabel: string;
  cpCostPerAcreLabel: string;
  cpCostPerQuintalLabel: string;
  cpAvgSellingPriceLabel: string;
  cpProfitPerAcreLabel: string;
  cpProfitMarginLabel: string;
  cpBreakEvenPriceLabel: string;
  cpHarvestedTotalLabel: string;
  cpSoldTotalLabel: string;
  cpRemainingStockLabel: string;
  cpExpenseBreakdownTitle: string;
  cpChartExpenseShareTitle: string;
  cpChartIncomeVsExpenseTitle: string;
  cpPerQuintalUnit: string;
  cpPerAcreUnit: string;
  cpSaveRecordBtn: string;
  cpUpdateRecordBtn: string;
  cpDownloadPdfBtn: string;
  cpNewCalculationBtn: string;
  cpSavedSuccessMsg: string;
  cpUpdatedSuccessMsg: string;
  cpValidationMissingMsg: string;
  cpSavedRecordsTitle: string;
  cpSavedRecordsEmpty: string;
  cpEditRecordBtn: string;
  cpLoadToReportBtn: string;
  cpDeleteRecordBtn: string;
  cpConfirmDeleteMsg: string;
  cpComparisonTitle: string;
  cpComparisonHint: string;
  cpSelectToCompareLabel: string;
  cpNoCompareRecordsMsg: string;
  cpTotalRecordsCount: string;
  // Admin Posts / Updates
  latestUpdatesHeading: string;
  latestUpdatesSub: string;
  noLatestUpdatesYet: string;
  adminTabManagePosts: string;
  managePostsTitle: string;
  managePostsDesc: string;
  createAdminPostTitle: string;
  editAdminPostTitle: string;
  postTitleLabel: string;
  postTitlePlaceholder: string;
  postDescLabel: string;
  postDescPlaceholder: string;
  uploadImagesBtn: string;
  uploadVideoBtn: string;
  uploadingMediaText: string;
  imageCaptionPlaceholder: string;
  removeVideoBtn: string;
  publishPostActionBtn: string;
  saveDraftActionBtn: string;
  updatePostActionBtn: string;
  postPublishedStatus: string;
  postDraftStatus: string;
  postPublishedSuccessMsg: string;
  postDraftSavedMsg: string;
  postUpdatedSuccessMsg: string;
  postConfirmDeleteMsg: string;
  noAdminPostsYet: string;
  imagesCountLabel: string;
  videoIncludedLabel: string;
  closeLightboxBtn: string;
  viewFullImageBtn: string;
  authorNameLabel: string;
  multilingualCaptionsToggle: string;
}

export const TRANSLATIONS: Record<Language, TranslationDict> = {
  mr: {
    brandName: 'महात्मा गांधी ग्रामविकास AI',
    tagline: 'स्मार्ट गावे, निरोगी पिके, सक्षम शेतकरी.',
    gandhiQuote: 'खरा भारत खेड्यांत वसतो. खेड्यांचा विकास हाच राष्ट्राचा खरा विकास आहे.',
    gandhiAttribution: '— महात्मा गांधीजी',
    navDashboard: 'मुख्य पान',
    navDiscussions: 'चर्चा मंच',
    navComplaints: 'तक्रारी',
    navPlantDoctor: 'पीक डॉक्टर AI',
    navGoogleMaps: 'Google Maps',
    navAdmin: 'प्रशासन',
    loginBtn: 'लॉगिन / नोंदणी',
    logoutBtn: 'बाहेर पडा',
    accountBtn: 'प्रोफाइल',
    welcomeFarmer: 'शेतकरी बंधू-भगिनींनो, आपले स्वागत आहे',
    heroTitle: 'महात्मा गांधी ग्रामविकास AI',
    heroSubtitle: 'स्मार्ट गावे, निरोगी पिके, सक्षम शेतकरी.',
    threePillarsTitle: 'प्रमुख सेवा विभाग',
    openSection: 'विभाग उघडा',
    pillarDiscussionTitle: 'सार्वजनिक चर्चा मंच',
    pillarDiscussionDesc: 'शेतीविषयक प्रश्न विचारा, अनुभवी शेतकऱ्यांच्या सल्ल्यावर चर्चा करा आणि उत्तरे द्या.',
    pillarComplaintTitle: 'शेतकरी तक्रार निवारण',
    pillarComplaintDesc: 'गावातील पाणी, वीज, रस्ते किंवा शेती विषयक तक्रारी फोटोसह नोंदवा व स्थिती पहा.',
    pillarDoctorTitle: 'पीक डॉक्टर — AI',
    pillarDoctorDesc: 'लॉगिनशिवाय थेट बाह्य Plant Doctor AI वेबसाइटवर जाऊन पिकांचे रोग, कीड व उपायांची माहिती मिळवा.',
    announcementsHeading: 'शासकीय योजना व कृषी सूचना',
    announcementsSub: 'प्रशासनाकडून प्रसिद्ध झालेल्या ताज्या योजना व शेती विषयक माहिती',
    categoryAll: 'सर्व',
    categoryAnnouncement: 'सूचना',
    categoryEducation: 'कृषी शिक्षण',
    categoryScheme: 'शासकीय योजना',
    mediaHeading: 'शेती मार्गदर्शन व्हिडिओ व छायाचित्रे',
    mediaSub: 'आधुनिक व सेंद्रिय शेतीची प्रात्यक्षिके',
    noAnnouncements: 'सध्या कोणत्याही सूचना उपलब्ध नाहीत.',
    noMedia: 'सध्या कोणतेही व्हिडिओ किंवा छायाचित्रे नाहीत.',
    discussionsTitle: 'सार्वजनिक शेतकरी चर्चा मंच',
    discussionsSubtitle: 'शेतकरी बंधूंचे प्रश्न, अनुभव आणि सल्ले सर्वांसाठी खुले आहेत',
    totalPosts: 'एकूण पोस्ट',
    totalComments: 'एकूण टिप्पण्या',
    totalReplies: 'एकूण उत्तरे',
    askQuestionTitle: 'नवीन प्रश्न किंवा विषय मांडा',
    questionTitleLabel: 'प्रश्नाचा विषय',
    questionTitlePlaceholder: 'उदा. कपाशीवरील लाल्या रोगावर कोणती उपाययोजना करावी?',
    questionBodyLabel: 'सविस्तर माहिती',
    questionBodyPlaceholder: 'तुमच्या पिकाची व समस्येची सविस्तर माहिती लिहा...',
    cropCategoryLabel: 'पीक निवडा',
    publishPostBtn: 'पोस्ट प्रकाशित करा',
    loginToPostHint: 'चर्चेत पोस्ट किंवा टिप्पणी करण्यासाठी कृपया शेतकरी लॉगिन करा.',
    writeCommentPlaceholder: 'तुमचा सल्ला किंवा टिप्पणी लिहा...',
    writeReplyPlaceholder: 'तुमचे उत्तर लिहा...',
    commentBtn: 'टिप्पणी पाठवा',
    replyBtn: 'उत्तर द्या',
    sendReplyBtn: 'उत्तर पाठवा',
    cancelBtn: 'रद्द करा',
    deleteBtn: 'हटवा',
    noPosts: 'अद्याप कोणतीही चर्चा नाही. पहिला प्रश्न विचारून सुरुवात करा!',
    cropGeneral: 'सर्वसाधारण शेती',
    cropCotton: 'कापूस',
    cropSoybean: 'सोयाबीन',
    cropSugarcane: 'ऊस',
    cropWheat: 'गहू',
    cropVegetables: 'भाजीपाला',
    cropRice: 'भात / तांदूळ',
    complaintsTitle: 'शेतकरी तक्रार केंद्र',
    complaintsSubtitle: 'तक्रारी सर्वांना दिसतील व प्रशासन त्यावर कार्यवाही करून स्थिती अद्ययावत करेल',
    submitComplaintTitle: 'नवीन तक्रार नोंदवा',
    complaintTitleLabel: 'तक्रारीचा विषय',
    complaintTitlePlaceholder: 'उदा. कालव्याचे पाणी वेळेवर न मिळणे / डीपी नादुरुस्त',
    complaintVillageLabel: 'गाव',
    complaintDescLabel: 'तक्रारीचे सविस्तर वर्णन',
    complaintDescPlaceholder: 'तक्रारीची नेमकी जागा आणि समस्या सविस्तर लिहा...',
    complaintPhotoLabel: 'फोटो जोडा (ऐच्छिक)',
    uploadPhotoBtn: 'फोटो निवडा',
    submitComplaintBtn: 'तक्रार नोंदवा',
    statusAll: 'सर्व',
    statusPending: 'प्रलंबित',
    statusInProgress: 'कार्यवाही सुरू',
    statusResolved: 'निराकरण झाले',
    adminNoteLabel: 'प्रशासन अभिप्राय',
    noComplaints: 'या गटात सध्या कोणतीही तक्रार नाही.',
    loginToComplainHint: 'तक्रार नोंदवण्यासाठी कृपया शेतकरी लॉगिन करा.',
    plantDoctorTitle: 'पीक डॉक्टर — AI कृषी सल्लागार',
    plantDoctorSubtitle: 'पिकांचे रोग, कीड, पिवळी पाने, खते, माती व पाणी व्यवस्थापनावर थेट मराठीत सल्ला',
    farmerChatProfile: 'शेतकरी प्रोफाइल',
    clearChatBtn: 'चॅट साफ करा',
    uploadLeafBtn: 'फोटो अपलोड',
    scanCameraBtn: 'कॅमेरा स्कॅन',
    capturePhotoBtn: 'फोटो काढा',
    closeCameraBtn: 'बंद करा',
    askDoctorPlaceholder: 'तुमच्या पिकाबद्दल विचारा (उदा. टोमॅटोची पाने पिवळी पडत आहेत)...',
    sendBtn: 'पाठवा',
    thinkingLabel: 'पीक डॉक्टर तपासत आहे...',
    loginForDoctorTitle: 'पीक डॉक्टर AI वापरण्यासाठी लॉगिन करा',
    loginForDoctorDesc: 'तुमचा चॅट इतिहास सुरक्षित ठेवण्यासाठी आणि तुमच्या जिल्ह्यानुसार अचूक सल्ला देण्यासाठी कृपया लॉगिन करा.',
    quickPromptYellow: 'माझ्या पिकांची पाने पिवळी पडत आहेत, कारण व उपाय सांगा.',
    quickPromptPests: 'पानांवर ठिपके व डाग दिसत आहेत, सेंद्रिय व रासायनिक उपाय सांगा.',
    quickPromptSoil: 'मातीचा पोत सुधारण्यासाठी सेंद्रिय खत कसे वापरावे?',
    quickPromptWater: 'उन्हाळ्यात ठिबक सिंचनाचे वेळापत्रक कसे ठरवावे?',
    suggestedQuestionsTitle: 'नेहमी विचारले जाणारे शेती प्रश्न (क्लिक करा)',
    optionalPhotoHint: 'फोटो अपलोड किंवा कॅमेरा स्कॅन पूर्णपणे ऐच्छिक आहे — फोटोशिवाय प्रश्न विचारा किंवा अधिक अचूक निदानासाठी फोटो जोडा.',
    followUpTitle: 'पुढील सल्ल्यासाठी विचारा:',
    followUpCropAge: 'माझ्या पिकाचे नाव आणि लागवडीचे वय ३० दिवस आहे, पुढील मार्गदर्शन द्या.',
    followUpSoilType: 'माझी जमीन काळी मध्यम आहे, त्यानुसार खत व पाणी नियोजन सांगा.',
    followUpSendPhoto: 'मी पानांचा फोटो अपलोड करत आहे, कृपया रोग तपासा.',
    followUpOrganicOnly: 'मला फक्त सेंद्रिय व घरगुती उपाय सविस्तर सांगा.',
    authModalTitle: 'खाते प्रवेश व नोंदणी',
    tabFarmerLogin: 'शेतकरी लॉगिन',
    tabFarmerRegister: 'नवीन नोंदणी',
    tabAdminLogin: 'प्रशासन लॉगिन',
    fullNameLabel: 'पूर्ण नाव',
    mobileLabel: 'मोबाईल क्रमांक',
    villageLabel: 'गाव',
    districtLabel: 'जिल्हा',
    stateLabel: 'राज्य',
    passwordLabel: 'पासवर्ड',
    signInBtn: 'लॉगिन करा',
    createAccountBtn: 'शेतकरी खाते तयार करा',
    orContinueGoogle: 'किंवा Google खात्याने प्रवेश करा',
    googleSignInBtn: 'Google ने लॉगिन करा',
    adminIdentifierLabel: 'अधिकृत प्रशासक आयडी / ईमेल',
    adminPasscodeLabel: 'प्रशासक पासवर्ड',
    adminLoginBtn: 'प्रशासन लॉगिन',
    adminClaimTitle: 'प्रथमच प्रशासन पासवर्ड सेट करा',
    adminClaimDesc: 'सुरू करण्यासाठी अधिकृत प्रशासक पासवर्ड तयार करा. हा पासवर्ड केवळ एकदाच सेट करता येतो.',
    adminClaimBtn: 'प्रशासक खाते सक्रिय करा',
    adminNoteGoogle: 'किंवा अधिकृत प्रशासन Google ईमेलने लॉगिन करा.',
    completeProfileTitle: 'तुमची गाव व जिल्हा माहिती पूर्ण करा',
    completeProfileDesc: 'चर्चा मंच आणि पीक डॉक्टरमध्ये अचूक स्थान दर्शविण्यासाठी ही माहिती आवश्यक आहे.',
    saveProfileBtn: 'माहिती जतन करा',
    adminTitle: 'प्रशासन नियंत्रण कक्ष',
    adminSubtitle: 'शेतकरी तक्रारी, चर्चा, सूचना, योजना व शेती व्हिडिओंचे व्यवस्थापन',
    statFarmers: 'नोंदणीकृत शेतकरी',
    statPosts: 'चर्चा पोस्ट',
    statComplaints: 'एकूण तक्रारी',
    statAnnouncements: 'सूचना व योजना',
    adminTabComplaints: 'तक्रारी व्यवस्थापित करा',
    adminTabAnnouncements: 'सूचना व योजना',
    adminTabMedia: 'व्हिडिओ व फोटो',
    adminTabDiscussions: 'चर्चा नियंत्रण',
    adminTabUsers: 'नोंदणीकृत शेतकरी',
    updateStatusBtn: 'स्थिती अद्ययावत करा',
    publishAnnouncementTitle: 'नवीन सूचना / योजना प्रकाशित करा',
    editAnnouncementTitle: 'सूचना संपादित करा',
    announcementTitleLabel: 'शीर्षक',
    announcementBodyLabel: 'तपशील',
    announcementCategoryLabel: 'प्रकार',
    saveAnnouncementBtn: 'प्रकाशित करा',
    uploadMediaTitle: 'शेती व्हिडिओ किंवा छायाचित्र अपलोड करा',
    mediaTitleLabel: 'शीर्षक',
    mediaDescLabel: 'माहिती / वर्णन',
    mediaTypeLabel: 'फाइल प्रकार',
    mediaTypeImage: 'छायाचित्र (Image)',
    mediaTypeVideo: 'व्हिडिओ (Video)',
    mediaFileLabel: 'फाइल निवडा',
    publishMediaBtn: 'अपलोड व प्रकाशित करा',
    registeredFarmersTitle: 'नोंदणीकृत शेतकरी यादी',
    joinedLabel: 'नोंदणी दिनांक',
    roleAdminLabel: 'प्रशासक',
    roleFarmerLabel: 'शेतकरी',
    loadingText: 'लोड होत आहे...',
    farmingVideosTitle: 'शेती व्हिडिओ कोपरा (Farming Videos)',
    farmingVideosSub: 'प्रशासनाने अपलोड केलेले उपयुक्त शेती प्रशिक्षण व्हिडिओ पहा',
    noVideosYet: 'या विभागात सध्या कोणतेही शेती व्हिडिओ उपलब्ध नाहीत.',
    adminTabVideos: 'शेती व्हिडिओ (MP4)',
    uploadMp4Title: 'नवीन MP4 शेती व्हिडिओ अपलोड करा',
    editVideoTitle: 'व्हिडिओ माहिती संपादित करा',
    videoTitleLabel: 'व्हिडिओचे शीर्षक',
    videoDescLabel: 'व्हिडिओचे वर्णन',
    videoCropNameLabel: 'पिकाचे नाव',
    videoCategoryLabel: 'व्हिडिओ विभाग (Category)',
    selectMp4Label: 'MP4 व्हिडिओ फाइल निवडा',
    publishVideoBtn: 'MP4 व्हिडिओ अपलोड व प्रकाशित करा',
    saveVideoChangesBtn: 'बदल जतन करा',
    catCropCare: 'पीक निगा (Crop Care)',
    catOrganicFarming: 'सेंद्रिय शेती (Organic Farming)',
    catIrrigation: 'सिंचन (Irrigation)',
    catFertilizers: 'खते (Fertilizers)',
    catPestControl: 'कीड नियंत्रण (Pest Control)',
    catModernFarming: 'आधुनिक शेती (Modern Farming)',
    adminTabAiLink: 'AI लिंक व्यवस्थापित करा',
    manageAiLinkTitle: 'Manage AI Link — बाह्य Plant Doctor AI लिंक',
    manageAiLinkDesc: 'वापरकर्त्यांनी Plant Doctor AI वर क्लिक केल्यावर ही बाह्य AI वेबसाइट नवीन ब्राउझर टॅबमध्ये थेट उघडेल.',
    aiUrlInputLabel: 'बाह्य AI वेबसाइट URL (https://...)',
    currentSavedAiUrlLabel: 'सध्या सक्रिय AI लिंक',
    saveAiLinkBtn: 'Save',
    updateAiLinkBtn: 'Update',
    aiLinkSavedMsg: 'AI लिंक डेटाबेसमध्ये यशस्वीरित्या जतन केली गेली.',
    aiLinkUpdatedMsg: 'AI लिंक यशस्वीरित्या अद्ययावत केली गेली — सर्व वापरकर्त्यांसाठी नवीन लिंक लागू झाली आहे.',
    openExternalAiLabel: 'बाह्य AI उघडून पहा',
    selectLocationOnMapsBtn: 'Google Maps वर तुमचे गाव स्थान निवडा',
    changeLocationOnMapsBtn: 'Google Maps वर स्थान बदला',
    mapPickerTitle: 'Google Maps वर तुमचे गाव स्थान निवडा',
    mapPickerSubtitle: 'तुमचे गाव, शहर किंवा पत्ता शोधा किंवा नकाशावर क्लिक करून पिन ठेवा.',
    mapSearchPlaceholder: 'गाव, शहर किंवा पत्ता शोधा...',
    useCurrentLocationBtn: 'सध्याचे GPS स्थान वापरा',
    confirmLocationBtn: 'स्थान निश्चित व जतन करा',
    locationRequiredError: 'नवीन खाते नोंदणीसाठी Google Maps वर स्थान निवडणे आवश्यक आहे.',
    locationConfirmedLabel: 'Google Maps स्थान निश्चित झाले',
    coordinatesLabel: 'अक्षांश / रेखांश',
    tapMapHint: 'नकाशावर कुठेही टॅप करा किंवा अचूक स्थानासाठी पिन हलवा.',
    detectingAddressLabel: 'पत्ता शोधत आहे...',
    liveWeatherRadarTitle: 'Live Weather Radar (थेट हवामान रडार)',
    liveWeatherRadarDesc: 'Zoom Earth वर थेट पावसाचा रडार, ढग, चक्रीवादळ आणि उपग्रह हवामान नकाशा थेट नवीन टॅबमध्ये पहा.',
    openWeatherRadarBtn: 'Live Weather Radar उघडा',
    googleMapsCardDesc: 'रस्ते, गावे, शेतजमीन, उपग्रह दृश्य, मार्ग आणि जवळची रुग्णालये, शाळा व बाजारपेठा Google Maps वर पहा.',
    openGoogleMapsBtn: 'Google Maps उघडा',
    adminTabUserLocations: "All Registered Users' Locations",
    allUsersLocationsTitle: "All Registered Users' Locations",
    allUsersLocationsDesc: 'नोंदणीकृत शेतकऱ्यांची जतन केलेली गाव स्थाने संवादात्मक नकाशावर पहा आणि जिल्हा व गावानुसार फिल्टर करा.',
    filterByDistrictLabel: 'जिल्ह्यानुसार फिल्टर',
    filterByVillageLabel: 'गावानुसार फिल्टर',
    allDistrictsOption: 'सर्व जिल्हे',
    allVillagesOption: 'सर्व गावे',
    mappedLocationsCountLabel: 'नकाशावर जतन स्थाने',
    villageDistributionTitle: 'गावनिहाय शेतकरी वितरण',
    noMappedUsersMessage: 'निवडलेल्या फिल्टरमध्ये जतन केलेले GPS नकाशा स्थान असलेले वापरकर्ते नाहीत.',
    navLegends: 'कृषी महापुरुष',
    legendsSectionTitleEn: 'LEGENDS OF AGRICULTURE & RURAL DEVELOPMENT',
    legendsSectionTitleLocal: 'भारताच्या कृषी व ग्रामीण विकासाचे महान योगदानकर्ते',
    legendsSectionSubtitle:
      'भारतातील हरित क्रांती, धवल क्रांती, कृषी संशोधन, सहकार चळवळ आणि ग्रामीण विकासात ऐतिहासिक योगदान देणाऱ्या महान व्यक्तिमत्त्वांचे डिजिटल संग्रहालय.',
    legendsFeaturedLabel: 'विशेष सन्माननीय व्यक्तिमत्त्व',
    readFullBiographyBtn: 'संपूर्ण चरित्र वाचा',
    backToLegendsBtn: 'महान योगदानकर्ते दालनाकडे परत जा',
    otherLegendsHeading: 'इतर महान योगदानकर्ते पहा',
    bioBackgroundTitle: '१. संपूर्ण परिचय व पार्श्वभूमी',
    bioEducationCareerTitle: '२. शिक्षण व कार्यकाळ',
    bioMajorAchievementsTitle: '३. प्रमुख कामगिरी व सन्मान',
    bioAgricultureContribTitle: '४. कृषी क्षेत्रातील योगदान',
    bioRuralDevContribTitle: '५. ग्रामीण विकासातील योगदान',
    bioSchemesInitiativesTitle: '६. महत्त्वाच्या योजना व उपक्रम',
    bioTimelineTitle: '७. प्रमुख टप्प्यांचा कालक्रम',
    bioLegacyLessonsTitle: '८. वारसा आणि भावी पिढ्यांसाठी संदेश',
    bioSourcesTitle: 'संदर्भ व अधिकृत स्रोत (Sources & References)',
    adminTabLegends: 'महान योगदानकर्ते व्यवस्थापन',
    adminLegendsTitle: 'कृषी व ग्रामीण विकास योगदानकर्ते व्यवस्थापन',
    adminLegendsDesc:
      'नवीन व्यक्तिमत्त्व जोडा, मराठी, हिंदी व इंग्रजी चरित्रे संपादित करा, छायाचित्रे अपलोड करा किंवा प्रसिद्ध/अप्रसिद्ध करा.',
    addNewLegendBtn: 'नवीन व्यक्तिमत्त्व जोडा',
    editLegendTitle: 'व्यक्तिमत्त्व व चरित्र संपादित करा',
    createLegendTitle: 'नवीन महान योगदानकर्ता जोडा',
    uploadLegendPhotoLabel: 'अधिकृत छायाचित्र अपलोड करा किंवा निवडा',
    legendFeaturedToggleLabel: 'मुख्य सन्माननीय दालन (Featured) म्हणून दाखवा',
    legendPublishedToggleLabel: 'शेतकरी डॅशबोर्डवर प्रसिद्ध करा (Published)',
    legendPublishedBadge: 'प्रसिद्ध (Published)',
    legendDraftBadge: 'अप्रसिद्ध (Draft)',
    legendSortOrderLabel: 'प्रदर्शन क्रम (Sort Order)',
    saveLegendBtn: 'व्यक्तिमत्त्व जतन करा',
    cancelEditBtn: 'रद्द करा',
    legendNameLabel: 'संपूर्ण नाव (आदरणीय उपाधीसह)',
    legendTitleLabel: 'पद / उपाधी',
    legendEraLabel: 'कालखंड / जन्म-कार्य तपशील',
    legendShortIntroLabel: 'संक्षिप्त परिचय',
    legendAchievementsHint: 'प्रत्येक ओळ वेगळा मुद्दा म्हणून लिहा (One item per line)',
    legendTimelineHint: 'ऐतिहासिक टप्पे व वर्षे जोडा',
    addMilestoneBtn: 'टप्पा जोडा',
    milestoneYearLabel: 'वर्ष',
    milestoneTitleLabel: 'घटनेचे शीर्षक',
    milestoneDescLabel: 'तपशील',
    publishBtn: 'प्रसिद्ध करा',
    unpublishBtn: 'लपवा (Unpublish)',
    deleteConfirmLegend: 'तुम्हाला खरोखर हे चरित्र काढून टाकायचे आहे का?',
    navSoilDoctor: 'Soil Doctor',
    soilDoctorCardTitle: 'माती डॉक्टर AI (Soil Doctor AI)',
    soilDoctorCardDesc:
      'मातीचे विश्लेषण करा, मातीचा प्रकार ओळखा, मातीची वैशिष्ट्ये जाणून घ्या आणि योग्य पिके शोधा.',
    openSoilDoctorBtn: 'SOIL DOCTOR उघडा',
    navCropProfit: 'पीक नफा कॅल्क्युलेटर',
    cropProfitTitle: 'पीक नफा कॅल्क्युलेटर (Crop Profit Calculator)',
    cropProfitSubtitle:
      'तुमच्या पिकाचा प्रत्येक खर्च आणि विक्री उत्पन्न लिहा. नफा-तोटा, एकरी खर्च, क्विंटल खर्च आणि संपूर्ण आर्थिक अहवाल त्वरित पहा.',
    cropProfitDashboardDesc:
      'बियाणे, खते, मजुरी, ट्रॅक्टर, सिंचन व विक्रीची नोंद करून अचूक नफा किंवा तोटा, एकरी खर्च, क्विंटल खर्च, चार्ट व PDF अहवाल काढा.',
    openCropProfitBtn: 'पीक नफा कॅल्क्युलेटर उघडा',
    cpTabCalculator: 'हिशोब आणि अहवाल',
    cpTabSavedCompare: 'माझे जतन केलेले हिशोब आणि तुलना',
    cpPrivacyNotice:
      'तुमचा सर्व शेती खर्च आणि उत्पन्नाचा हिशोब तुमच्या खात्यात पूर्णपणे खाजगी (Private) राहतो.',
    cpLoginToSaveHint:
      'तुमचा हिशोब खात्यात सुरक्षित जतन करण्यासाठी व मागील हंगामांची तुलना पाहण्यासाठी कृपया लॉगिन करा.',
    cpSectionFarmerDetails: '१. शेतकरी, पीक आणि जमिनीची माहिती',
    cpFarmerNameLabel: 'शेतकऱ्याचे नाव',
    cpVillageLabel: 'गाव',
    cpDistrictLabel: 'जिल्हा',
    cpCropNameLabel: 'पिकाचे नाव',
    cpCropNamePlaceholder: 'उदा. सोयाबीन, कापूस, ऊस, कांदा, गहू',
    cpSeasonLabel: 'शेती हंगाम',
    cpSeasonKharif: 'खरीप (Kharif)',
    cpSeasonRabi: 'रब्बी (Rabi)',
    cpSeasonSummer: 'उन्हाळी (Summer)',
    cpSeasonAnnual: 'वार्षिक / बारमाही',
    cpLandAreaLabel: 'एकूण जमीन क्षेत्र',
    cpLandUnitAcre: 'एकर (Acre)',
    cpLandUnitHectare: 'हेक्टर (Hectare)',
    cpLandUnitGuntha: 'गुंठा (Guntha)',
    cpStartDateLabel: 'लागवड सुरुवात दिनांक',
    cpHarvestDateLabel: 'कापणी / काढणी दिनांक',
    cpSectionExpenses: '२. प्रत्येक शेती खर्चाची नोंद करा',
    cpExpenseCategoryLabel: 'खर्चाचा प्रकार',
    cpCustomExpenseNameLabel: 'इतर / स्वतःचे खर्चाचे नाव',
    cpCustomExpensePlaceholder: 'खर्चाचे नाव लिहा...',
    cpExpenseDateLabel: 'दिनांक',
    cpExpenseAmountLabel: 'रक्कम (₹)',
    cpExpenseNoteLabel: 'तपशील (ऐच्छिक)',
    cpAddExpenseBtn: 'नवीन खर्च जोडा',
    cpQuickAddHint: 'खालील बटणावर क्लिक करून थेट खर्चाची ओळ जोडा:',
    cpRunningExpensesLabel: 'आतापर्यंतचा एकूण खर्च',
    cpNoExpensesYet: 'अद्याप कोणताही खर्च नोंदवलेला नाही. वरील प्रकारांपैकी निवडून खर्च जोडा.',
    cpExpSeeds: 'बियाणे',
    cpExpFertilizers: 'खते',
    cpExpPesticides: 'कीटकनाशके / औषधे',
    cpExpLabour: 'मजुरी खर्च',
    cpExpTractor: 'ट्रॅक्टर आणि यंत्रसामग्री',
    cpExpDiesel: 'डिझेल आणि इंधन',
    cpExpElectricity: 'वीज बिल',
    cpExpIrrigation: 'सिंचन आणि पाणी',
    cpExpLandPrep: 'जमीन मशागत',
    cpExpTransport: 'वाहतूक खर्च',
    cpExpPackaging: 'पॅकेजिंग / बारदान',
    cpExpStorage: 'साठवणूक / गोदाम',
    cpExpLandRent: 'जमिनीचे भाडे / खंड',
    cpExpLoanInterest: 'कर्जाचे व्याज',
    cpExpOther: 'इतर खर्च',
    cpExpCustom: 'स्वतःचे खर्चाचे नाव लिहा',
    cpSectionIncome: '३. पीक उत्पादन आणि विक्री उत्पन्न नोंदवा',
    cpHarvestedQtyLabel: 'एकूण काढलेले पीक उत्पादन',
    cpHarvestUnitLabel: 'मोजमाप एकक',
    cpUnitKg: 'किलो (kg)',
    cpUnitQuintal: 'क्विंटल (Quintal)',
    cpUnitTonne: 'टन (Tonne)',
    cpSalesTitle: 'पीक विक्री नोंदी (वेगवेगळ्या दराने अनेक विक्री जोडा)',
    cpSaleDateLabel: 'विक्री दिनांक',
    cpSaleQtyLabel: 'विकलेले प्रमाण',
    cpSaleUnitLabel: 'एकक',
    cpSalePricePerUnitLabel: 'विक्री दर प्रति एकक (₹)',
    cpSaleTotalLabel: 'एकूण रक्कम (₹)',
    cpSaleNoteLabel: 'खरेदीदार / बाजार (ऐच्छिक)',
    cpAddSaleBtn: 'आणखी विक्री जोडा',
    cpAdditionalIncomeLabel: 'अतिरिक्त उत्पन्न असल्यास (₹) — उदा. चारा, भुसा',
    cpAdditionalIncomeNoteLabel: 'अतिरिक्त उत्पन्नाचा तपशील',
    cpRunningIncomeLabel: 'आतापर्यंतचे एकूण उत्पन्न',
    cpOversoldWarning: 'टीप: विकलेले एकूण प्रमाण काढलेल्या उत्पादनापेक्षा जास्त दिसत आहे.',
    cpReportHeading: '४. संपूर्ण आर्थिक नफा-तोटा अहवाल',
    cpProfitBannerTitle: 'शेतकऱ्याला निव्वळ नफा झाला आहे',
    cpLossBannerTitle: 'शेतकऱ्याला तोटा सहन करावा लागला आहे',
    cpBreakEvenBannerTitle: 'ना नफा ना तोटा स्थिती (Break-Even)',
    cpTotalExpensesLabel: 'एकूण शेती गुंतवणूक (खर्च)',
    cpTotalIncomeLabel: 'एकूण उत्पन्न',
    cpCropSalesIncomeLabel: 'पीक विक्रीतून उत्पन्न',
    cpNetProfitLossLabel: 'निव्वळ नफा / तोटा',
    cpCostPerAcreLabel: 'प्रति एकर खर्च',
    cpCostPerQuintalLabel: 'प्रति क्विंटल उत्पादन खर्च',
    cpAvgSellingPriceLabel: 'सरासरी विक्री दर',
    cpProfitPerAcreLabel: 'प्रति एकर नफा / तोटा',
    cpProfitMarginLabel: 'नफा टक्केवारी (Profit Margin)',
    cpBreakEvenPriceLabel: 'ना-नफा ना-तोटा दर (Break-Even Price)',
    cpHarvestedTotalLabel: 'एकूण उत्पादन',
    cpSoldTotalLabel: 'एकूण विकलेले प्रमाण',
    cpRemainingStockLabel: 'शिल्लक साठा (Stock)',
    cpExpenseBreakdownTitle: 'खर्चाचे प्रकारनिहाय वर्गीकरण',
    cpChartExpenseShareTitle: 'खर्चाची विभागणी (चार्ट)',
    cpChartIncomeVsExpenseTitle: 'उत्पन्न विरुद्ध खर्च तुलना (चार्ट)',
    cpPerQuintalUnit: 'प्रति क्विंटल',
    cpPerAcreUnit: 'प्रति एकर',
    cpSaveRecordBtn: 'खात्यात अहवाल जतन करा',
    cpUpdateRecordBtn: 'जतन केलेला अहवाल अद्ययावत करा',
    cpDownloadPdfBtn: 'PDF अहवाल डाउनलोड करा',
    cpNewCalculationBtn: 'नवीन हिशोब सुरू करा',
    cpSavedSuccessMsg: 'तुमचा पीक नफा अहवाल तुमच्या खात्यात खाजगीरित्या जतन केला गेला.',
    cpUpdatedSuccessMsg: 'तुमचा पीक नफा अहवाल यशस्वीरित्या अद्ययावत केला गेला.',
    cpValidationMissingMsg: 'कृपया शेतकऱ्याचे नाव आणि पिकाचे नाव भरा.',
    cpSavedRecordsTitle: 'तुमचे जतन केलेले खाजगी पीक हिशोब',
    cpSavedRecordsEmpty: 'अद्याप कोणताही पीक नफा हिशोब जतन केलेला नाही.',
    cpEditRecordBtn: 'संपादित करा',
    cpLoadToReportBtn: 'अहवाल पहा',
    cpDeleteRecordBtn: 'हटवा',
    cpConfirmDeleteMsg: 'तुम्हाला हा पीक आर्थिक अहवाल खात्रीने हटवायचा आहे का?',
    cpComparisonTitle: 'मागील पीक हंगामांची तुलना',
    cpComparisonHint: 'तुलना करण्यासाठी किमान २ किंवा अधिक जतन केलेले हंगाम निवडा.',
    cpSelectToCompareLabel: 'तुलनेत समाविष्ट करा',
    cpNoCompareRecordsMsg: 'हंगामांची तुलना पाहण्यासाठी किमान दोन पीक अहवाल जतन करा आणि निवडा.',
    cpTotalRecordsCount: 'एकूण जतन केलेले हिशोब',
    latestUpdatesHeading: 'ताज्या बातम्या, अद्यतने आणि यशोगाथा (Latest Updates / News & Achievements)',
    latestUpdatesSub: 'प्रशासनाकडून प्रसिद्ध केलेली महत्त्वाची शेती व ग्रामविकास माहिती, छायाचित्रे आणि व्हिडिओ',
    noLatestUpdatesYet: 'अद्याप कोणतीही नवीन पोस्ट किंवा बातमी प्रसिद्ध केलेली नाही.',
    adminTabManagePosts: 'Manage Posts (पोस्ट व्यवस्थापन)',
    managePostsTitle: 'Manage Posts — बातम्या व पोस्ट व्यवस्थापन',
    managePostsDesc:
      'शेतकऱ्यांसाठी नवीन माहिती, एकाधिक छायाचित्रे (कॅप्शनसह) आणि व्हिडिओ पोस्ट तयार करा, मसुदा (Draft) जतन करा किंवा प्रसिद्ध करा.',
    createAdminPostTitle: 'नवीन पोस्ट तयार करा',
    editAdminPostTitle: 'पोस्ट संपादित करा',
    postTitleLabel: 'पोस्टचे शीर्षक',
    postTitlePlaceholder: 'पोस्टचे स्पष्ट शीर्षक लिहा...',
    postDescLabel: 'पोस्टचा मजकूर / सविस्तर माहिती',
    postDescPlaceholder: 'शेतकऱ्यांसाठी संपूर्ण माहिती, योजना किंवा सूचना येथे लिहा...',
    uploadImagesBtn: 'छायाचित्रे अपलोड करा (एकाधिक)',
    uploadVideoBtn: 'व्हिडिओ अपलोड करा',
    uploadingMediaText: 'अपलोड होत आहे... कृपया प्रतीक्षा करा.',
    imageCaptionPlaceholder: 'या फोटोखालील कॅप्शन / माहिती लिहा (ऐच्छिक)...',
    removeVideoBtn: 'व्हिडिओ काढा',
    publishPostActionBtn: 'प्रसिद्ध करा (Publish)',
    saveDraftActionBtn: 'मसुदा जतन करा (Draft)',
    updatePostActionBtn: 'बदल जतन करा',
    postPublishedStatus: 'प्रसिद्ध (Published)',
    postDraftStatus: 'मसुदा (Draft)',
    postPublishedSuccessMsg: 'पोस्ट यशस्वीरित्या प्रसिद्ध करण्यात आली.',
    postDraftSavedMsg: 'पोस्ट मसुदा (Draft) म्हणून जतन करण्यात आली.',
    postUpdatedSuccessMsg: 'पोस्ट यशस्वीरित्या अद्ययावत करण्यात आली.',
    postConfirmDeleteMsg: 'तुम्हाला ही पोस्ट कायमची हटवायची आहे का?',
    noAdminPostsYet: 'अद्याप कोणतीही प्रशासन पोस्ट तयार केलेली नाही.',
    imagesCountLabel: 'फोटो',
    videoIncludedLabel: 'व्हिडिओ',
    closeLightboxBtn: 'बंद करा',
    viewFullImageBtn: 'पूर्ण आकारात पहा',
    authorNameLabel: 'लेखकाचे नाव (Author)',
    multilingualCaptionsToggle: 'मराठी / हिंदी / English मजकूर जोडा (ऐच्छिक)',
  },
  hi: {
    brandName: 'महात्मा गांधी ग्रामविकास AI',
    tagline: 'स्मार्ट गाँव, स्वस्थ फसलें, सशक्त किसान।',
    gandhiQuote: 'असली भारत गाँवों में बसता है। गाँवों की प्रगति ही राष्ट्र की सच्ची प्रगति है।',
    gandhiAttribution: '— महात्मा गांधीजी',
    navDashboard: 'मुख्य पृष्ठ',
    navDiscussions: 'चर्चा मंच',
    navComplaints: 'शिकायतें',
    navPlantDoctor: 'पौध डॉक्टर AI',
    navGoogleMaps: 'Google Maps',
    navAdmin: 'प्रशासन',
    loginBtn: 'लॉगिन / पंजीकरण',
    logoutBtn: 'लॉगआउट',
    accountBtn: 'प्रोफाइल',
    welcomeFarmer: 'किसान भाइयों और बहनों, आपका स्वागत है',
    heroTitle: 'महात्मा गांधी ग्रामविकास AI',
    heroSubtitle: 'स्मार्ट गाँव, स्वस्थ फसलें, सशक्त किसान।',
    threePillarsTitle: 'प्रमुख सेवाएं',
    openSection: 'विभाग खोलें',
    pillarDiscussionTitle: 'सार्वजनिक चर्चा मंच',
    pillarDiscussionDesc: 'खेती से जुड़े सवाल पूछें, अन्य किसानों के अनुभव पढ़ें और अपनी सलाह साझा करें।',
    pillarComplaintTitle: 'किसान शिकायत निवारण',
    pillarComplaintDesc: 'गाँव की सिंचाई, बिजली, सड़क या कृषि समस्या फोटो सहित दर्ज करें और स्थिति देखें।',
    pillarDoctorTitle: 'पौध डॉक्टर — AI',
    pillarDoctorDesc: 'बिना लॉगिन के सीधे बाहरी Plant Doctor AI वेबसाइट पर जाकर फसल रोग, कीट और समाधान पाएं।',
    announcementsHeading: 'सरकारी योजनाएं व कृषि सूचनाएं',
    announcementsSub: 'प्रशासन द्वारा जारी नवीनतम योजनाएं, प्रशिक्षण और कृषि मार्गदर्शन',
    categoryAll: 'सभी',
    categoryAnnouncement: 'सूचना',
    categoryEducation: 'कृषि शिक्षा',
    categoryScheme: 'सरकारी योजना',
    mediaHeading: 'खेती प्रशिक्षण वीडियो व चित्र',
    mediaSub: 'आधुनिक एवं जैविक खेती के व्यावहारिक उदाहरण',
    noAnnouncements: 'वर्तमान में कोई सूचना उपलब्ध नहीं है।',
    noMedia: 'वर्तमान में कोई वीडियो या चित्र उपलब्ध नहीं है।',
    discussionsTitle: 'सार्वजनिक किसान चर्चा मंच',
    discussionsSubtitle: 'किसानों के प्रश्न, सुझाव और संवाद सभी के लिए खुले हैं',
    totalPosts: 'कुल पोस्ट',
    totalComments: 'कुल टिप्पणियाँ',
    totalReplies: 'कुल उत्तर',
    askQuestionTitle: 'नया प्रश्न या विषय लिखें',
    questionTitleLabel: 'प्रश्न का शीर्षक',
    questionTitlePlaceholder: 'जैसे: धान की पत्तियों के पीले पड़ने पर क्या उपाय करें?',
    questionBodyLabel: 'विस्तृत विवरण',
    questionBodyPlaceholder: 'अपनी फसल और समस्या के बारे में विस्तार से लिखें...',
    cropCategoryLabel: 'फसल चुनें',
    publishPostBtn: 'पोस्ट प्रकाशित करें',
    loginToPostHint: 'चर्चा में पोस्ट या टिप्पणी करने के लिए कृपया किसान लॉगिन करें।',
    writeCommentPlaceholder: 'अपनी सलाह या टिप्पणी लिखें...',
    writeReplyPlaceholder: 'अपना उत्तर लिखें...',
    commentBtn: 'टिप्पणी भेजें',
    replyBtn: 'उत्तर दें',
    sendReplyBtn: 'उत्तर भेजें',
    cancelBtn: 'रद्द करें',
    deleteBtn: 'हटाएं',
    noPosts: 'अभी कोई चर्चा नहीं है। पहला प्रश्न पूछकर शुरुआत करें!',
    cropGeneral: 'सामान्य खेती',
    cropCotton: 'कपास',
    cropSoybean: 'सोयाबीन',
    cropSugarcane: 'गन्ना',
    cropWheat: 'गेहूं',
    cropVegetables: 'सब्जियां',
    cropRice: 'धान / चावल',
    complaintsTitle: 'किसान शिकायत केंद्र',
    complaintsSubtitle: 'सभी शिकायतें सार्वजनिक रूप से दिखती हैं और प्रशासन उनकी स्थिति अपडेट करता है',
    submitComplaintTitle: 'नई शिकायत दर्ज करें',
    complaintTitleLabel: 'शिकायत का विषय',
    complaintTitlePlaceholder: 'जैसे: नहर का पानी न आना / ट्रांसफॉर्मर खराब होना',
    complaintVillageLabel: 'गाँव',
    complaintDescLabel: 'शिकायत का पूरा विवरण',
    complaintDescPlaceholder: 'समस्या का स्थान और विवरण स्पष्ट रूप से लिखें...',
    complaintPhotoLabel: 'फोटो संलग्न करें (वैकल्पिक)',
    uploadPhotoBtn: 'फोटो चुनें',
    submitComplaintBtn: 'शिकायत दर्ज करें',
    statusAll: 'सभी',
    statusPending: 'लंबित',
    statusInProgress: 'प्रगति पर',
    statusResolved: 'समाधान हो गया',
    adminNoteLabel: 'प्रशासन की टिप्पणी',
    noComplaints: 'इस श्रेणी में कोई शिकायत नहीं मिली।',
    loginToComplainHint: 'शिकायत दर्ज करने के लिए कृपया किसान लॉगिन करें।',
    plantDoctorTitle: 'पौध डॉक्टर — AI कृषि विशेषज्ञ',
    plantDoctorSubtitle: 'पौधों के रोग, कीट, पीले पत्ते, खाद, मिट्टी और सिंचाई पर सीधे हिंदी में सलाह',
    farmerChatProfile: 'किसान प्रोफाइल',
    clearChatBtn: 'चैट साफ करें',
    uploadLeafBtn: 'फोटो अपलोड',
    scanCameraBtn: 'कैमरा स्कैन',
    capturePhotoBtn: 'फोटो लें',
    closeCameraBtn: 'बंद करें',
    askDoctorPlaceholder: 'अपनी फसल से जुड़ा प्रश्न पूछें (जैसे: टमाटर के पत्ते मुड़ रहे हैं)...',
    sendBtn: 'भेजें',
    thinkingLabel: 'पौध डॉक्टर जांच कर रहा है...',
    loginForDoctorTitle: 'पौध डॉक्टर AI के लिए लॉगिन करें',
    loginForDoctorDesc: 'आपका चैट इतिहास सुरक्षित रखने और आपके जिले के अनुसार सटीक सलाह देने के लिए लॉगिन आवश्यक है।',
    quickPromptYellow: 'मेरी फसल के पत्ते पीले पड़ रहे हैं, कारण और उपाय बताएं।',
    quickPromptPests: 'पत्तों पर धब्बे और दाग दिख रहे हैं, जैविक और रासायनिक उपाय बताएं।',
    quickPromptSoil: 'मिट्टी की गुणवत्ता सुधारने के लिए जैविक खाद का उपयोग कैसे करें?',
    quickPromptWater: 'गर्मियों में ड्रिप सिंचाई का शेड्यूल कैसे तय करें?',
    suggestedQuestionsTitle: 'प्रमुख कृषि प्रश्न (तुरंत उत्तर के लिए क्लिक करें)',
    optionalPhotoHint: 'फोटो अपलोड या कैमरा स्कैन पूरी तरह वैकल्पिक है — बिना फोटो के सवाल पूछें या बेहतर जांच के लिए फोटो जोड़ें।',
    followUpTitle: 'अगले मार्गदर्शन के लिए पूछें:',
    followUpCropAge: 'मेरी फसल का नाम और बुवाई की उम्र 30 दिन है, आगे की सलाह दें।',
    followUpSoilType: 'मेरी मिट्टी काली दोमट है, इसके अनुसार खाद और सिंचाई बताएं।',
    followUpSendPhoto: 'मैं पत्ते का फोटो भेज रहा हूँ, कृपया जांच करें।',
    followUpOrganicOnly: 'कृपया केवल जैविक और पारंपरिक उपाय विस्तार से बताएं।',
    authModalTitle: 'खाता लॉगिन व पंजीकरण',
    tabFarmerLogin: 'किसान लॉगिन',
    tabFarmerRegister: 'नया पंजीकरण',
    tabAdminLogin: 'प्रशासन लॉगिन',
    fullNameLabel: 'पूरा नाम',
    mobileLabel: 'मोबाइल नंबर',
    villageLabel: 'गाँव',
    districtLabel: 'जिला',
    stateLabel: 'राज्य',
    passwordLabel: 'पासवर्ड',
    signInBtn: 'लॉगिन करें',
    createAccountBtn: 'किसान खाता बनाएं',
    orContinueGoogle: 'या Google खाते से आगे बढ़ें',
    googleSignInBtn: 'Google से लॉगिन करें',
    adminIdentifierLabel: 'अधिकृत प्रशासन आईडी / ईमेल',
    adminPasscodeLabel: 'प्रशासन पासवर्ड',
    adminLoginBtn: 'प्रशासन लॉगिन',
    adminClaimTitle: 'पहली बार प्रशासन पासवर्ड सेट करें',
    adminClaimDesc: 'पोर्टल प्रबंधन के लिए सुरक्षित प्रशासन पासवर्ड बनाएं। यह केवल एक बार सेट किया जा सकता है।',
    adminClaimBtn: 'प्रशासन खाता सक्रिय करें',
    adminNoteGoogle: 'या अधिकृत प्रशासन Google ईमेल से लॉगिन करें।',
    completeProfileTitle: 'अपना गाँव और जिला विवरण पूरा करें',
    completeProfileDesc: 'चर्चा मंच और पौध डॉक्टर चैट में आपका नाम और स्थान दिखाने के लिए यह आवश्यक है।',
    saveProfileBtn: 'विवरण सहेजें',
    adminTitle: 'प्रशासन नियंत्रण पैनल',
    adminSubtitle: 'किसान शिकायतों, चर्चाओं, सूचनाओं, योजनाओं और कृषि वीडियो का प्रबंधन',
    statFarmers: 'पंजीकृत किसान',
    statPosts: 'चर्चा पोस्ट',
    statComplaints: 'कुल शिकायतें',
    statAnnouncements: 'सूचनाएं व योजनाएं',
    adminTabComplaints: 'शिकायत प्रबंधन',
    adminTabAnnouncements: 'सूचनाएं व योजनाएं',
    adminTabMedia: 'वीडियो व चित्र',
    adminTabDiscussions: 'चर्चा नियंत्रण',
    adminTabUsers: 'पंजीकृत किसान',
    updateStatusBtn: 'स्थिति अपडेट करें',
    publishAnnouncementTitle: 'नई सूचना / योजना प्रकाशित करें',
    editAnnouncementTitle: 'सूचना संपादित करें',
    announcementTitleLabel: 'शीर्षक',
    announcementBodyLabel: 'विवरण',
    announcementCategoryLabel: 'श्रेणी',
    saveAnnouncementBtn: 'प्रकाशित करें',
    uploadMediaTitle: 'खेती वीडियो या फोटो अपलोड करें',
    mediaTitleLabel: 'शीर्षक',
    mediaDescLabel: 'विवरण',
    mediaTypeLabel: 'मीडिया प्रकार',
    mediaTypeImage: 'फोटो (Image)',
    mediaTypeVideo: 'वीडियो (Video)',
    mediaFileLabel: 'फाइल चुनें',
    publishMediaBtn: 'अपलोड व प्रकाशित करें',
    registeredFarmersTitle: 'पंजीकृत किसानों की सूची',
    joinedLabel: 'पंजीकरण तिथि',
    roleAdminLabel: 'प्रशासक',
    roleFarmerLabel: 'किसान',
    loadingText: 'लोड हो रहा है...',
    farmingVideosTitle: 'खेती वीडियो कॉर्नर (Farming Videos)',
    farmingVideosSub: 'प्रशासन द्वारा अपलोड किए गए उपयोगी कृषि प्रशिक्षण वीडियो देखें',
    noVideosYet: 'इस श्रेणी में अभी कोई खेती वीडियो उपलब्ध नहीं है।',
    adminTabVideos: 'खेती वीडियो (MP4)',
    uploadMp4Title: 'नया MP4 खेती वीडियो अपलोड करें',
    editVideoTitle: 'वीडियो विवरण संपादित करें',
    videoTitleLabel: 'वीडियो का शीर्षक',
    videoDescLabel: 'वीडियो का विवरण',
    videoCropNameLabel: 'फसल का नाम',
    videoCategoryLabel: 'वीडियो श्रेणी (Category)',
    selectMp4Label: 'MP4 वीडियो फाइल चुनें',
    publishVideoBtn: 'MP4 वीडियो अपलोड व प्रकाशित करें',
    saveVideoChangesBtn: 'बदलाव सहेजें',
    catCropCare: 'फसल देखभाल (Crop Care)',
    catOrganicFarming: 'जैविक खेती (Organic Farming)',
    catIrrigation: 'सिंचाई (Irrigation)',
    catFertilizers: 'उर्वरक (Fertilizers)',
    catPestControl: 'कीट नियंत्रण (Pest Control)',
    catModernFarming: 'आधुनिक खेती (Modern Farming)',
    adminTabAiLink: 'AI लिंक प्रबंधित करें',
    manageAiLinkTitle: 'Manage AI Link — बाहरी Plant Doctor AI लिंक',
    manageAiLinkDesc: 'किसानों द्वारा Plant Doctor AI पर क्लिक करने पर यह बाहरी AI वेबसाइट सीधे नए ब्राउज़र टैब में खुलेगी।',
    aiUrlInputLabel: 'बाहरी AI वेबसाइट URL (https://...)',
    currentSavedAiUrlLabel: 'वर्तमान सक्रिय AI लिंक',
    saveAiLinkBtn: 'Save',
    updateAiLinkBtn: 'Update',
    aiLinkSavedMsg: 'AI लिंक डेटाबेस में सफलतापूर्वक सहेजी गई।',
    aiLinkUpdatedMsg: 'AI लिंक सफलतापूर्वक अपडेट की गई — सभी उपयोगकर्ताओं के लिए नई लिंक सक्रिय हो गई है।',
    openExternalAiLabel: 'बाहरी AI खोलकर देखें',
    selectLocationOnMapsBtn: 'Google Maps पर अपने गाँव का स्थान चुनें',
    changeLocationOnMapsBtn: 'Google Maps पर स्थान बदलें',
    mapPickerTitle: 'Google Maps पर अपने गाँव का स्थान चुनें',
    mapPickerSubtitle: 'अपना गाँव, कस्बा या पता खोजें या नक्शे पर क्लिक करके पिन लगाएं।',
    mapSearchPlaceholder: 'गाँव, कस्बा या पता खोजें...',
    useCurrentLocationBtn: 'वर्तमान GPS स्थान उपयोग करें',
    confirmLocationBtn: 'स्थान की पुष्टि करें और सहेजें',
    locationRequiredError: 'नया खाता पंजीकृत करने के लिए Google Maps पर स्थान चुनना अनिवार्य है।',
    locationConfirmedLabel: 'Google Maps स्थान की पुष्टि हो गई',
    coordinatesLabel: 'निर्देशांक',
    tapMapHint: 'सटीक स्थान चुनने के लिए नक्शे पर क्लिक करें या पिन को खींचें।',
    detectingAddressLabel: 'पता खोजा जा रहा है...',
    liveWeatherRadarTitle: 'Live Weather Radar (लाइव मौसम रडार)',
    liveWeatherRadarDesc: 'Zoom Earth पर लाइव बारिश रडार, बादल, तूफान और सैटेलाइट मौसम मानचित्र सीधे नए टैब में देखें।',
    openWeatherRadarBtn: 'Live Weather Radar खोलें',
    googleMapsCardDesc: 'सड़कें, गाँव, खेत, सैटेलाइट दृश्य, दिशा-निर्देश और नजदीकी अस्पताल, स्कूल व बाजार Google Maps पर देखें।',
    openGoogleMapsBtn: 'Google Maps खोलें',
    adminTabUserLocations: "All Registered Users' Locations",
    allUsersLocationsTitle: "All Registered Users' Locations",
    allUsersLocationsDesc: 'पंजीकृत किसानों के सहेजे गए गाँव स्थान इंटरैक्टिव मानचित्र पर देखें और जिला व गाँव के अनुसार फ़िल्टर करें।',
    filterByDistrictLabel: 'जिले के अनुसार फ़िल्टर',
    filterByVillageLabel: 'गाँव के अनुसार फ़िल्टर',
    allDistrictsOption: 'सभी जिले',
    allVillagesOption: 'सभी गाँव',
    mappedLocationsCountLabel: 'सहेजे गए मानचित्र स्थान',
    villageDistributionTitle: 'गाँव-वार किसान वितरण',
    noMappedUsersMessage: 'चयनित फ़िल्टर में सहेजे गए मानचित्र निर्देशांक वाले कोई उपयोगकर्ता नहीं मिले।',
    navLegends: 'कृषि विभूतियाँ',
    legendsSectionTitleEn: 'LEGENDS OF AGRICULTURE & RURAL DEVELOPMENT',
    legendsSectionTitleLocal: 'भारत के कृषि एवं ग्रामीण विकास के महान योगदानकर्ता',
    legendsSectionSubtitle:
      'भारत की हरित क्रांति, श्वेत क्रांति, कृषि विज्ञान, सहकारिता आंदोलन और ग्रामीण विकास में ऐतिहासिक योगदान देने वाली महान विभूतियों का डिजिटल संग्रहालय।',
    legendsFeaturedLabel: 'विशिष्ट सम्माननीय व्यक्तित्व',
    readFullBiographyBtn: 'पूर्ण जीवनी पढ़ें',
    backToLegendsBtn: 'महान योगदानकर्ता दीर्घा पर वापस जाएं',
    otherLegendsHeading: 'अन्य महान योगदानकर्ताओं को देखें',
    bioBackgroundTitle: '1. पूर्ण परिचय एवं पृष्ठभूमि',
    bioEducationCareerTitle: '2. शिक्षा एवं कार्यकाल',
    bioMajorAchievementsTitle: '3. प्रमुख उपलब्धियाँ एवं सम्मान',
    bioAgricultureContribTitle: '4. कृषि क्षेत्र में योगदान',
    bioRuralDevContribTitle: '5. ग्रामीण विकास में योगदान',
    bioSchemesInitiativesTitle: '6. प्रमुख योजनाएँ एवं पहल',
    bioTimelineTitle: '7. प्रमुख ऐतिहासिक घटनाक्रम (Timeline)',
    bioLegacyLessonsTitle: '8. विरासत एवं भावी पीढ़ियों के लिए प्रेरणा',
    bioSourcesTitle: 'स्रोत एवं संदर्भ (Sources & References)',
    adminTabLegends: 'महान योगदानकर्ता प्रबंधन',
    adminLegendsTitle: 'कृषि एवं ग्रामीण विकास विभूति प्रबंधन',
    adminLegendsDesc:
      'नया व्यक्तित्व जोड़ें, मराठी, हिंदी और अंग्रेजी में जीवनियाँ संपादित करें, फ़ोटो अपलोड करें और प्रोफ़ाइल प्रकाशित या अप्रकाशित करें।',
    addNewLegendBtn: 'नया व्यक्तित्व जोड़ें',
    editLegendTitle: 'व्यक्तित्व एवं जीवनी संपादित करें',
    createLegendTitle: 'नया महान योगदानकर्ता जोड़ें',
    uploadLegendPhotoLabel: 'प्रामाणिक फ़ोटो अपलोड करें या चुनें',
    legendFeaturedToggleLabel: 'प्रमुख सम्माननीय कार्ड (Featured) के रूप में दिखाएं',
    legendPublishedToggleLabel: 'डैशबोर्ड पर प्रकाशित करें (Published)',
    legendPublishedBadge: 'प्रकाशित',
    legendDraftBadge: 'अप्रकाशित',
    legendSortOrderLabel: 'प्रदर्शन क्रम (Sort Order)',
    saveLegendBtn: 'प्रोफ़ाइल सहेजें',
    cancelEditBtn: 'रद्द करें',
    legendNameLabel: 'पूरा नाम (सम्मानजनक उपाधि सहित)',
    legendTitleLabel: 'उपाधि / भूमिका',
    legendEraLabel: 'जीवनकाल / अवधि विवरण',
    legendShortIntroLabel: 'संक्षिप्त परिचय',
    legendAchievementsHint: 'प्रत्येक पंक्ति में एक बिंदु लिखें (One item per line)',
    legendTimelineHint: 'ऐतिहासिक मील के पत्थर एवं वर्ष जोड़ें',
    addMilestoneBtn: 'घटना जोड़ें',
    milestoneYearLabel: 'वर्ष',
    milestoneTitleLabel: 'शीर्षक',
    milestoneDescLabel: 'विवरण',
    publishBtn: 'प्रकाशित करें',
    unpublishBtn: 'अप्रकाशित करें',
    deleteConfirmLegend: 'क्या आप वास्तव में इस प्रोफ़ाइल को हटाना चाहते हैं?',
    navSoilDoctor: 'Soil Doctor',
    soilDoctorCardTitle: 'मृदा डॉक्टर AI (Soil Doctor AI)',
    soilDoctorCardDesc:
      'मिट्टी का विश्लेषण करें, मिट्टी के प्रकार पहचानें, मिट्टी की विशेषताएँ जानें और उपयुक्त फसलों की खोज करें।',
    openSoilDoctorBtn: 'SOIL DOCTOR खोलें',
    navCropProfit: 'फसल लाभ कैलकुलेटर',
    cropProfitTitle: 'फसल लाभ कैलकुलेटर (Crop Profit Calculator)',
    cropProfitSubtitle:
      'अपनी फसल का हर खर्च और बिक्री आय दर्ज करें। शुद्ध लाभ-हानि, प्रति एकड़ लागत, प्रति क्विंटल लागत और पूरी वित्तीय रिपोर्ट तुरंत देखें।',
    cropProfitDashboardDesc:
      'बीज, खाद, मजदूरी, ट्रैक्टर, सिंचाई व बिक्री जोड़कर सटीक लाभ या हानि, प्रति एकड़ लागत, क्विंटल लागत, चार्ट और PDF रिपोर्ट प्राप्त करें।',
    openCropProfitBtn: 'फसल लाभ कैलकुलेटर खोलें',
    cpTabCalculator: 'हिसाब और रिपोर्ट',
    cpTabSavedCompare: 'मेरे सहेजे गए रिकॉर्ड और तुलना',
    cpPrivacyNotice:
      'आपके सभी खेती खर्च और आय के वित्तीय रिकॉर्ड आपके खाते में पूरी तरह निजी (Private) रहते हैं।',
    cpLoginToSaveHint:
      'अपने खाते में रिपोर्ट सहेजने और पिछले फसल मौसमों की तुलना करने के लिए कृपया लॉगिन करें।',
    cpSectionFarmerDetails: '1. किसान, फसल और जमीन का विवरण',
    cpFarmerNameLabel: 'किसान का नाम',
    cpVillageLabel: 'गाँव',
    cpDistrictLabel: 'जिला',
    cpCropNameLabel: 'फसल का नाम',
    cpCropNamePlaceholder: 'जैसे: सोयाबीन, कपास, गन्ना, प्याज, गेहूँ',
    cpSeasonLabel: 'खेती का मौसम',
    cpSeasonKharif: 'खरीफ (Kharif)',
    cpSeasonRabi: 'रबी (Rabi)',
    cpSeasonSummer: 'जायद / ग्रीष्म (Summer)',
    cpSeasonAnnual: 'वार्षिक / बारहमासी',
    cpLandAreaLabel: 'कुल भूमि क्षेत्रफल',
    cpLandUnitAcre: 'एकड़ (Acre)',
    cpLandUnitHectare: 'हेक्टेयर (Hectare)',
    cpLandUnitGuntha: 'गुंठा (Guntha)',
    cpStartDateLabel: 'बुवाई शुरू होने की तारीख',
    cpHarvestDateLabel: 'कटाई की तारीख',
    cpSectionExpenses: '2. हर खेती खर्च दर्ज करें',
    cpExpenseCategoryLabel: 'खर्च का प्रकार',
    cpCustomExpenseNameLabel: 'अन्य / कस्टम खर्च का नाम',
    cpCustomExpensePlaceholder: 'खर्च का नाम लिखें...',
    cpExpenseDateLabel: 'तारीख',
    cpExpenseAmountLabel: 'राशि (₹)',
    cpExpenseNoteLabel: 'विवरण (वैकल्पिक)',
    cpAddExpenseBtn: 'नया खर्च जोड़ें',
    cpQuickAddHint: 'तुरंत खर्च जोड़ने के लिए नीचे किसी भी श्रेणी पर क्लिक करें:',
    cpRunningExpensesLabel: 'अब तक का कुल खर्च',
    cpNoExpensesYet: 'अभी तक कोई खर्च दर्ज नहीं किया गया है। ऊपर से श्रेणी चुनकर खर्च जोड़ें।',
    cpExpSeeds: 'बीज',
    cpExpFertilizers: 'उर्वरक / खाद',
    cpExpPesticides: 'कीटनाशक / दवाइयाँ',
    cpExpLabour: 'मजदूरी शुल्क',
    cpExpTractor: 'ट्रैक्टर और मशीनरी',
    cpExpDiesel: 'डीजल और ईंधन',
    cpExpElectricity: 'बिजली बिल',
    cpExpIrrigation: 'सिंचाई और पानी',
    cpExpLandPrep: 'भूमि तैयारी / जुताई',
    cpExpTransport: 'परिवहन / भाड़ा',
    cpExpPackaging: 'पैकेजिंग / बोरा',
    cpExpStorage: 'भंडारण / गोदाम',
    cpExpLandRent: 'जमीन का किराया / ठेका',
    cpExpLoanInterest: 'ऋण ब्याज',
    cpExpOther: 'अन्य खर्च',
    cpExpCustom: 'स्वयं खर्च का नाम लिखें',
    cpSectionIncome: '3. फसल उत्पादन और बिक्री आय दर्ज करें',
    cpHarvestedQtyLabel: 'कुल उत्पादित मात्रा',
    cpHarvestUnitLabel: 'माप की इकाई',
    cpUnitKg: 'किलोग्राम (kg)',
    cpUnitQuintal: 'क्विंटल (Quintal)',
    cpUnitTonne: 'टन (Tonne)',
    cpSalesTitle: 'फसल बिक्री प्रविष्टियाँ (अलग-अलग दरों पर कई बिक्री जोड़ें)',
    cpSaleDateLabel: 'बिक्री की तारीख',
    cpSaleQtyLabel: 'बेची गई मात्रा',
    cpSaleUnitLabel: 'इकाई',
    cpSalePricePerUnitLabel: 'प्रति इकाई बिक्री मूल्य (₹)',
    cpSaleTotalLabel: 'कुल बिक्री राशि (₹)',
    cpSaleNoteLabel: 'खरीदार / मंडी (वैकल्पिक)',
    cpAddSaleBtn: 'एक और बिक्री जोड़ें',
    cpAdditionalIncomeLabel: 'अतिरिक्त आय यदि कोई हो (₹) — जैसे चारा, भूसा',
    cpAdditionalIncomeNoteLabel: 'अतिरिक्त आय का विवरण',
    cpRunningIncomeLabel: 'अब तक की कुल आय',
    cpOversoldWarning: 'नोट: बेची गई कुल मात्रा कुल उत्पादन से अधिक दिखाई दे रही है।',
    cpReportHeading: '4. विस्तृत वित्तीय लाभ-हानि रिपोर्ट',
    cpProfitBannerTitle: 'किसान को शुद्ध लाभ हुआ है',
    cpLossBannerTitle: 'किसान को हानि (नुकसान) हुई है',
    cpBreakEvenBannerTitle: 'न लाभ न हानि स्थिति (Break-Even)',
    cpTotalExpensesLabel: 'कुल खेती निवेश (खर्च)',
    cpTotalIncomeLabel: 'कुल आय',
    cpCropSalesIncomeLabel: 'फसल बिक्री से आय',
    cpNetProfitLossLabel: 'शुद्ध लाभ / हानि',
    cpCostPerAcreLabel: 'प्रति एकड़ लागत',
    cpCostPerQuintalLabel: 'प्रति क्विंटल लागत',
    cpAvgSellingPriceLabel: 'औसत बिक्री मूल्य',
    cpProfitPerAcreLabel: 'प्रति एकड़ लाभ / हानि',
    cpProfitMarginLabel: 'लाभ प्रतिशत (Profit Margin)',
    cpBreakEvenPriceLabel: 'ब्रेक-ईवन बिक्री मूल्य (बिना नुकसान का दर)',
    cpHarvestedTotalLabel: 'कुल कटाई मात्रा',
    cpSoldTotalLabel: 'कुल बेची गई मात्रा',
    cpRemainingStockLabel: 'शेष बचा स्टॉक',
    cpExpenseBreakdownTitle: 'खर्च का श्रेणीवार विवरण',
    cpChartExpenseShareTitle: 'खर्च का वितरण (चार्ट)',
    cpChartIncomeVsExpenseTitle: 'आय बनाम खर्च तुलना (चार्ट)',
    cpPerQuintalUnit: 'प्रति क्विंटल',
    cpPerAcreUnit: 'प्रति एकड़',
    cpSaveRecordBtn: 'खाते में रिपोर्ट सहेजें',
    cpUpdateRecordBtn: 'सहेजी गई रिपोर्ट अपडेट करें',
    cpDownloadPdfBtn: 'PDF रिपोर्ट डाउनलोड करें',
    cpNewCalculationBtn: 'नया हिसाब शुरू करें',
    cpSavedSuccessMsg: 'आपकी फसल लाभ रिपोर्ट आपके खाते में निजी रूप से सहेजी गई।',
    cpUpdatedSuccessMsg: 'आपकी फसल लाभ रिपोर्ट सफलतापूर्वक अपडेट की गई।',
    cpValidationMissingMsg: 'कृपया किसान का नाम और फसल का नाम दर्ज करें।',
    cpSavedRecordsTitle: 'आपके सहेजे गए निजी फसल रिकॉर्ड',
    cpSavedRecordsEmpty: 'अभी तक कोई फसल लाभ रिपोर्ट सहेजी नहीं गई है।',
    cpEditRecordBtn: 'संपादित करें',
    cpLoadToReportBtn: 'रिपोर्ट देखें',
    cpDeleteRecordBtn: 'हटाएँ',
    cpConfirmDeleteMsg: 'क्या आप वाकई इस वित्तीय फसल रिपोर्ट को हटाना चाहते हैं?',
    cpComparisonTitle: 'पिछले फसल मौसमों की तुलना',
    cpComparisonHint: 'तुलना करने के लिए कम से कम 2 सहेजे गए मौसम चुनें।',
    cpSelectToCompareLabel: 'तुलना में शामिल करें',
    cpNoCompareRecordsMsg: 'तुलना देखने के लिए कम से कम दो फसल रिपोर्ट सहेजें और चुनें।',
    cpTotalRecordsCount: 'कुल सहेजे गए रिकॉर्ड',
    latestUpdatesHeading: 'ताज़ा अपडेट / समाचार और उपलब्धियाँ (Latest Updates / News & Achievements)',
    latestUpdatesSub: 'प्रशासन द्वारा प्रकाशित कृषि समाचार, योजनाएँ, फ़ोटो गैलरी और मार्गदर्शन वीडियो',
    noLatestUpdatesYet: 'अभी तक कोई नई पोस्ट या समाचार प्रकाशित नहीं हुआ है।',
    adminTabManagePosts: 'Manage Posts (पोस्ट प्रबंधन)',
    managePostsTitle: 'Manage Posts — प्रशासन पोस्ट और अपडेट प्रबंधन',
    managePostsDesc:
      'किसानों के लिए नई अपडेट, कैप्शन सहित अनेक फ़ोटो और वीडियो पोस्ट बनाएँ, ड्राफ़्ट सहेजें या सीधे प्रकाशित करें।',
    createAdminPostTitle: 'नई पोस्ट बनाएँ',
    editAdminPostTitle: 'पोस्ट संपादित करें',
    postTitleLabel: 'पोस्ट का शीर्षक',
    postTitlePlaceholder: 'पोस्ट का स्पष्ट शीर्षक लिखें...',
    postDescLabel: 'पोस्ट का विवरण / पाठ',
    postDescPlaceholder: 'किसानों के लिए पूरी जानकारी या अपडेट यहाँ लिखें...',
    uploadImagesBtn: 'फ़ोटो अपलोड करें (एक या अनेक)',
    uploadVideoBtn: 'वीडियो अपलोड करें',
    uploadingMediaText: 'अपलोड हो रहा है... कृपया प्रतीक्षा करें।',
    imageCaptionPlaceholder: 'फ़ोटो के नीचे कैप्शन लिखें (वैकल्पिक)...',
    removeVideoBtn: 'वीडियो हटाएँ',
    publishPostActionBtn: 'प्रकाशित करें (Publish)',
    saveDraftActionBtn: 'ड्राफ़्ट सहेजें (Draft)',
    updatePostActionBtn: 'बदलाव सहेजें',
    postPublishedStatus: 'प्रकाशित (Published)',
    postDraftStatus: 'ड्राफ़्ट (Draft)',
    postPublishedSuccessMsg: 'पोस्ट सफलतापूर्वक प्रकाशित की गई।',
    postDraftSavedMsg: 'पोस्ट ड्राफ़्ट के रूप में सहेजी गई।',
    postUpdatedSuccessMsg: 'पोस्ट सफलतापूर्वक अपडेट की गई।',
    postConfirmDeleteMsg: 'क्या आप वाकई इस पोस्ट को हटाना चाहते हैं?',
    noAdminPostsYet: 'अभी तक कोई प्रशासन पोस्ट नहीं बनाई गई है।',
    imagesCountLabel: 'फ़ोटो',
    videoIncludedLabel: 'वीडियो',
    closeLightboxBtn: 'बंद करें',
    viewFullImageBtn: 'पूरा चित्र देखें',
    authorNameLabel: 'लेखक का नाम (Author)',
    multilingualCaptionsToggle: 'मराठी / हिंदी / English कैप्शन जोड़ें (वैकल्पिक)',
  },
  en: {
    brandName: 'MAHATMA GANDHI GRAMVIKAS AI',
    tagline: 'Smart Villages, Healthy Crops, Empowered Farmers.',
    gandhiQuote: 'The soul of India lives in its villages. Rural self-reliance is the foundation of true progress.',
    gandhiAttribution: '— Mahatma Gandhi Ji',
    navDashboard: 'Dashboard',
    navDiscussions: 'Discussions',
    navComplaints: 'Complaints',
    navPlantDoctor: 'Plant Doctor',
    navGoogleMaps: 'Google Maps',
    navAdmin: 'Admin',
    loginBtn: 'Login / Register',
    logoutBtn: 'Sign Out',
    accountBtn: 'Profile',
    welcomeFarmer: 'Welcome to the Village Development Portal',
    heroTitle: 'MAHATMA GANDHI GRAMVIKAS AI',
    heroSubtitle: 'Smart Villages, Healthy Crops, Empowered Farmers.',
    threePillarsTitle: 'Core Village Services',
    openSection: 'Open Section',
    pillarDiscussionTitle: 'Public Discussion',
    pillarDiscussionDesc: 'Ask farming questions, share practical field advice, and reply to fellow farmers.',
    pillarComplaintTitle: 'Farmer Complaints',
    pillarComplaintDesc: 'Submit village water, electricity, road, or crop issues with photos and track live status.',
    pillarDoctorTitle: 'Plant Doctor — AI',
    pillarDoctorDesc: 'Open the external Plant Doctor AI website directly in a new browser tab — no login required.',
    announcementsHeading: 'Announcements & Government Schemes',
    announcementsSub: 'Official agricultural updates, educational guides, and farmer welfare schemes',
    categoryAll: 'All',
    categoryAnnouncement: 'Announcement',
    categoryEducation: 'Education',
    categoryScheme: 'Govt Scheme',
    mediaHeading: 'Farming Videos & Visual Guides',
    mediaSub: 'Field demonstrations and crop management resources published by Gramvikas Admin',
    noAnnouncements: 'No announcements published yet.',
    noMedia: 'No farming videos or images uploaded yet.',
    discussionsTitle: 'Public Farmer Discussion Forum',
    discussionsSubtitle: 'Open community knowledge sharing across villages, districts, and states',
    totalPosts: 'Total Posts',
    totalComments: 'Total Comments',
    totalReplies: 'Total Replies',
    askQuestionTitle: 'Start a New Discussion',
    questionTitleLabel: 'Question Title',
    questionTitlePlaceholder: 'e.g., How to treat yellow mosaic on soybean leaves?',
    questionBodyLabel: 'Detailed Description',
    questionBodyPlaceholder: 'Describe crop stage, symptoms, and soil conditions...',
    cropCategoryLabel: 'Crop Category',
    publishPostBtn: 'Publish Post',
    loginToPostHint: 'Please sign in as a farmer to publish questions, comments, or replies.',
    writeCommentPlaceholder: 'Write your advice or comment...',
    writeReplyPlaceholder: 'Write a reply...',
    commentBtn: 'Post Comment',
    replyBtn: 'Reply',
    sendReplyBtn: 'Send Reply',
    cancelBtn: 'Cancel',
    deleteBtn: 'Delete',
    noPosts: 'No discussions yet. Ask the first question to begin!',
    cropGeneral: 'General Farming',
    cropCotton: 'Cotton',
    cropSoybean: 'Soybean',
    cropSugarcane: 'Sugarcane',
    cropWheat: 'Wheat',
    cropVegetables: 'Vegetables',
    cropRice: 'Rice / Paddy',
    complaintsTitle: 'Public Farmer Complaints',
    complaintsSubtitle: 'Transparent village issue reporting with live administrative status updates',
    submitComplaintTitle: 'Submit a Complaint',
    complaintTitleLabel: 'Complaint Title',
    complaintTitlePlaceholder: 'e.g., Irrigation canal blockage near East sector',
    complaintVillageLabel: 'Village',
    complaintDescLabel: 'Complaint Description',
    complaintDescPlaceholder: 'Provide exact location and details of the issue...',
    complaintPhotoLabel: 'Attach Photo (Optional)',
    uploadPhotoBtn: 'Choose Photo',
    submitComplaintBtn: 'Submit Complaint',
    statusAll: 'All',
    statusPending: 'Pending',
    statusInProgress: 'In Progress',
    statusResolved: 'Resolved',
    adminNoteLabel: 'Admin Remark',
    noComplaints: 'No complaints found in this status filter.',
    loginToComplainHint: 'Please sign in as a farmer to submit a new complaint.',
    plantDoctorTitle: 'Plant Doctor — AI Crop Specialist',
    plantDoctorSubtitle: 'Ask about plant diseases, pests, yellow leaves, fertilizers, soil, watering, or scan a leaf photo',
    farmerChatProfile: 'Farmer Profile',
    clearChatBtn: 'Clear History',
    uploadLeafBtn: 'Upload Photo',
    scanCameraBtn: 'Camera Scan',
    capturePhotoBtn: 'Capture Leaf',
    closeCameraBtn: 'Close',
    askDoctorPlaceholder: 'Ask about your crop (e.g., tomato leaves turning yellow)...',
    sendBtn: 'Send',
    thinkingLabel: 'Plant Doctor is analyzing...',
    loginForDoctorTitle: 'Sign in to consult Plant Doctor AI',
    loginForDoctorDesc: 'Sign in so Plant Doctor can remember your individual chat history and tailor advice to your district and state.',
    quickPromptYellow: 'My crop leaves are turning yellow. What are the causes and solutions?',
    quickPromptPests: 'There are spots and marks on the leaves. Suggest organic and chemical solutions.',
    quickPromptSoil: 'How should organic manure be used to improve soil texture and health?',
    quickPromptWater: 'How should a drip irrigation schedule be planned in summer?',
    suggestedQuestionsTitle: 'Common Crop Questions (Click for Instant Guidance)',
    optionalPhotoHint: 'Photo upload and camera scan are completely optional — click any question for an instant answer, or attach a photo for image-based analysis.',
    followUpTitle: 'Ask a Follow-up Question:',
    followUpCropAge: 'My crop is 30 days old since sowing. What should be my next step?',
    followUpSoilType: 'My soil is medium black soil. Tailor the manure and watering plan.',
    followUpSendPhoto: 'I am attaching a leaf photo. Please examine it carefully.',
    followUpOrganicOnly: 'Please share only organic and traditional care options in detail.',
    authModalTitle: 'Account Access & Registration',
    tabFarmerLogin: 'Farmer Login',
    tabFarmerRegister: 'Farmer Register',
    tabAdminLogin: 'Admin Login',
    fullNameLabel: 'Full Name',
    mobileLabel: 'Mobile Number',
    villageLabel: 'Village',
    districtLabel: 'District',
    stateLabel: 'State',
    passwordLabel: 'Password',
    signInBtn: 'Sign In',
    createAccountBtn: 'Register Farmer Account',
    orContinueGoogle: 'Or continue with Google',
    googleSignInBtn: 'Sign in with Google',
    adminIdentifierLabel: 'Authorized Admin ID or Email',
    adminPasscodeLabel: 'Admin Password',
    adminLoginBtn: 'Sign In as Admin',
    adminClaimTitle: 'First-Time Admin Setup',
    adminClaimDesc: 'Set your authorized admin password to activate the admin console. This claim locks automatically once set.',
    adminClaimBtn: 'Activate Admin Access',
    adminNoteGoogle: 'Or sign in using the authorized Admin Google account.',
    completeProfileTitle: 'Complete Your Farmer Location Profile',
    completeProfileDesc: 'Your name, village, district, and state are automatically shown in discussions and Plant Doctor AI.',
    saveProfileBtn: 'Save Profile',
    adminTitle: 'Admin Control Center',
    adminSubtitle: 'Manage farmer complaints, discussions, announcements, government schemes, and media',
    statFarmers: 'Registered Farmers',
    statPosts: 'Discussion Posts',
    statComplaints: 'Total Complaints',
    statAnnouncements: 'Announcements & Schemes',
    adminTabComplaints: 'Complaints',
    adminTabAnnouncements: 'Announcements & Schemes',
    adminTabMedia: 'Videos & Images',
    adminTabDiscussions: 'Moderation',
    adminTabUsers: 'Farmers',
    updateStatusBtn: 'Update Status',
    publishAnnouncementTitle: 'Publish New Announcement or Scheme',
    editAnnouncementTitle: 'Edit Announcement',
    announcementTitleLabel: 'Title',
    announcementBodyLabel: 'Content',
    announcementCategoryLabel: 'Category',
    saveAnnouncementBtn: 'Publish',
    uploadMediaTitle: 'Upload Farming Video or Image',
    mediaTitleLabel: 'Title',
    mediaDescLabel: 'Description',
    mediaTypeLabel: 'Media Type',
    mediaTypeImage: 'Image',
    mediaTypeVideo: 'Video',
    mediaFileLabel: 'Select File',
    publishMediaBtn: 'Upload & Publish',
    registeredFarmersTitle: 'Registered Farmers Directory',
    joinedLabel: 'Joined',
    roleAdminLabel: 'Admin',
    roleFarmerLabel: 'Farmer',
    loadingText: 'Loading...',
    farmingVideosTitle: 'Farming Videos',
    farmingVideosSub: 'Watch practical MP4 farming training videos uploaded by Gramvikas Admin',
    noVideosYet: 'No farming videos available in this category yet.',
    adminTabVideos: 'Farming Videos (MP4)',
    uploadMp4Title: 'Upload MP4 Farming Video',
    editVideoTitle: 'Edit Video Details',
    videoTitleLabel: 'Video Title',
    videoDescLabel: 'Description',
    videoCropNameLabel: 'Crop Name',
    videoCategoryLabel: 'Category',
    selectMp4Label: 'Choose MP4 Video File',
    publishVideoBtn: 'Upload & Publish MP4',
    saveVideoChangesBtn: 'Save Changes',
    catCropCare: 'Crop Care',
    catOrganicFarming: 'Organic Farming',
    catIrrigation: 'Irrigation',
    catFertilizers: 'Fertilizers',
    catPestControl: 'Pest Control',
    catModernFarming: 'Modern Farming',
    adminTabAiLink: 'Manage AI Link',
    manageAiLinkTitle: 'Manage AI Link',
    manageAiLinkDesc: 'When any user clicks Plant Doctor AI, this external AI website opens directly in a new browser tab without requiring login.',
    aiUrlInputLabel: 'External AI Website URL',
    currentSavedAiUrlLabel: 'Currently Active AI Link',
    saveAiLinkBtn: 'Save',
    updateAiLinkBtn: 'Update',
    aiLinkSavedMsg: 'External AI link saved to the database.',
    aiLinkUpdatedMsg: 'External AI link updated — all Plant Doctor AI buttons now launch this URL.',
    openExternalAiLabel: 'Open External AI',
    selectLocationOnMapsBtn: 'Select Your Village Location on Google Maps',
    changeLocationOnMapsBtn: 'Change Location on Google Maps',
    mapPickerTitle: 'Select Your Village Location on Google Maps',
    mapPickerSubtitle: 'Search for your village, town, farm, or address, or tap/drag the marker to your exact location.',
    mapSearchPlaceholder: 'Search village, town, farm, or address...',
    useCurrentLocationBtn: 'Use Current GPS Location',
    confirmLocationBtn: 'Confirm Location',
    locationRequiredError: 'Selecting your village location on Google Maps is required for new registration.',
    locationConfirmedLabel: 'Google Maps Location Confirmed',
    coordinatesLabel: 'Coordinates',
    tapMapHint: 'Tap anywhere on the map or drag the marker to adjust your exact spot.',
    detectingAddressLabel: 'Detecting village, district, and state...',
    liveWeatherRadarTitle: 'Live Weather Radar',
    liveWeatherRadarDesc: 'Explore live weather radar, rainfall, clouds, storms, and satellite weather maps directly on Zoom Earth in a new tab.',
    openWeatherRadarBtn: 'Open Live Weather Radar',
    googleMapsCardDesc: 'Explore roads, villages, farms, satellite imagery, directions, and nearby hospitals, schools, and markets on Google Maps.',
    openGoogleMapsBtn: 'Open Google Maps',
    adminTabUserLocations: "All Registered Users' Locations",
    allUsersLocationsTitle: "All Registered Users' Locations",
    allUsersLocationsDesc: 'View saved locations of registered users on an interactive map, filter by district and village, and click markers for details.',
    filterByDistrictLabel: 'Filter by District',
    filterByVillageLabel: 'Filter by Village',
    allDistrictsOption: 'All Districts',
    allVillagesOption: 'All Villages',
    mappedLocationsCountLabel: 'Saved Map Locations',
    villageDistributionTitle: 'Village-Level User Distribution',
    noMappedUsersMessage: 'No registered users with saved map coordinates match the selected filters.',
    navLegends: 'Legends',
    legendsSectionTitleEn: 'LEGENDS OF AGRICULTURE & RURAL DEVELOPMENT',
    legendsSectionTitleLocal: 'भारताच्या कृषी व ग्रामीण विकासाचे महान योगदानकर्ते',
    legendsSectionSubtitle:
      'A curated digital museum celebrating the scientists, cooperative builders, and public leaders who strengthened Indian agriculture, food security, and rural livelihoods.',
    legendsFeaturedLabel: 'Featured Honour Profile',
    readFullBiographyBtn: 'Read Full Biography',
    backToLegendsBtn: 'Back to Legends Gallery',
    otherLegendsHeading: 'Explore Other Great Contributors',
    bioBackgroundTitle: '1. Introduction & Background',
    bioEducationCareerTitle: '2. Education & Career',
    bioMajorAchievementsTitle: '3. Major Achievements',
    bioAgricultureContribTitle: '4. Contributions to Agriculture',
    bioRuralDevContribTitle: '5. Contributions to Rural Development',
    bioSchemesInitiativesTitle: '6. Important Schemes & Initiatives',
    bioTimelineTitle: '7. Timeline of Major Milestones',
    bioLegacyLessonsTitle: '8. Legacy & Lessons for Future Generations',
    bioSourcesTitle: 'Sources and References',
    adminTabLegends: 'Manage Legends',
    adminLegendsTitle: 'Legends of Agriculture & Rural Development Management',
    adminLegendsDesc:
      'Add new personalities, edit biographies in Marathi, Hindi, and English, upload authentic photographs, add achievements and timeline events, or publish/unpublish profiles.',
    addNewLegendBtn: 'Add New Personality',
    editLegendTitle: 'Edit Personality & Biography',
    createLegendTitle: 'Add New Personality',
    uploadLegendPhotoLabel: 'Upload or Update Authentic Photograph',
    legendFeaturedToggleLabel: 'Display as Featured Prominent Profile',
    legendPublishedToggleLabel: 'Publish on Public Dashboard',
    legendPublishedBadge: 'Published',
    legendDraftBadge: 'Unpublished',
    legendSortOrderLabel: 'Display Order',
    saveLegendBtn: 'Save Profile',
    cancelEditBtn: 'Cancel',
    legendNameLabel: 'Full Name (with respectful honorific)',
    legendTitleLabel: 'Title / Designation',
    legendEraLabel: 'Lifespan / Era Details',
    legendShortIntroLabel: 'Short Introduction',
    legendAchievementsHint: 'Enter one point per line',
    legendTimelineHint: 'Add historical events and milestone years',
    addMilestoneBtn: 'Add Milestone',
    milestoneYearLabel: 'Year',
    milestoneTitleLabel: 'Event Title',
    milestoneDescLabel: 'Details',
    publishBtn: 'Publish',
    unpublishBtn: 'Unpublish',
    deleteConfirmLegend: 'Are you sure you want to delete this personality profile?',
    navSoilDoctor: 'Soil Doctor',
    soilDoctorCardTitle: 'Soil Doctor AI',
    soilDoctorCardDesc:
      'Analyse soil, identify soil types, explore soil characteristics and discover suitable crops.',
    openSoilDoctorBtn: 'OPEN SOIL DOCTOR',
    navCropProfit: 'Crop Profit',
    cropProfitTitle: 'CROP PROFIT CALCULATOR',
    cropProfitSubtitle:
      'Enter every farming expense and crop sale manually to see instant net profit or loss, cost per acre, cost per quintal, and a detailed financial report.',
    cropProfitDashboardDesc:
      'Record seeds, fertilizers, labour, tractor, irrigation, and multiple crop sales to calculate net profit or loss, cost per acre/quintal, charts, and PDF reports.',
    openCropProfitBtn: 'OPEN CROP PROFIT CALCULATOR',
    cpTabCalculator: 'Calculator & Report',
    cpTabSavedCompare: 'Saved Records & Season Comparison',
    cpPrivacyNotice:
      'All your crop expense and income records are stored privately in your farmer account.',
    cpLoginToSaveHint:
      'Please sign in to save reports privately to your account and compare previous crop seasons.',
    cpSectionFarmerDetails: '1. Farmer, Crop & Land Information',
    cpFarmerNameLabel: 'Farmer Name',
    cpVillageLabel: 'Village',
    cpDistrictLabel: 'District',
    cpCropNameLabel: 'Crop Name',
    cpCropNamePlaceholder: 'e.g. Soybean, Cotton, Sugarcane, Onion, Wheat',
    cpSeasonLabel: 'Farming Season',
    cpSeasonKharif: 'Kharif',
    cpSeasonRabi: 'Rabi',
    cpSeasonSummer: 'Summer',
    cpSeasonAnnual: 'Annual / Perennial',
    cpLandAreaLabel: 'Total Land Area',
    cpLandUnitAcre: 'Acre',
    cpLandUnitHectare: 'Hectare',
    cpLandUnitGuntha: 'Guntha',
    cpStartDateLabel: 'Cultivation Start Date',
    cpHarvestDateLabel: 'Harvest Date',
    cpSectionExpenses: '2. Enter Every Farming Expense',
    cpExpenseCategoryLabel: 'Expense Category',
    cpCustomExpenseNameLabel: 'Custom Expense Name',
    cpCustomExpensePlaceholder: 'Enter custom expense name...',
    cpExpenseDateLabel: 'Date',
    cpExpenseAmountLabel: 'Amount (₹)',
    cpExpenseNoteLabel: 'Notes (Optional)',
    cpAddExpenseBtn: 'Add Expense Row',
    cpQuickAddHint: 'Quick-add an expense row by clicking any category below:',
    cpRunningExpensesLabel: 'Running Total Expenses',
    cpNoExpensesYet: 'No expenses added yet. Click any category above or Add Expense Row to start.',
    cpExpSeeds: 'Seeds',
    cpExpFertilizers: 'Fertilizers',
    cpExpPesticides: 'Pesticides',
    cpExpLabour: 'Labour charges',
    cpExpTractor: 'Tractor and machinery',
    cpExpDiesel: 'Diesel and fuel',
    cpExpElectricity: 'Electricity',
    cpExpIrrigation: 'Irrigation and water',
    cpExpLandPrep: 'Land preparation',
    cpExpTransport: 'Transport',
    cpExpPackaging: 'Packaging',
    cpExpStorage: 'Storage',
    cpExpLandRent: 'Land rent',
    cpExpLoanInterest: 'Loan interest',
    cpExpOther: 'Other expenses',
    cpExpCustom: 'Custom Expense Name',
    cpSectionIncome: '3. Enter Crop Income & Sales',
    cpHarvestedQtyLabel: 'Total Harvested Quantity',
    cpHarvestUnitLabel: 'Unit',
    cpUnitKg: 'kg',
    cpUnitQuintal: 'quintal',
    cpUnitTonne: 'tonne',
    cpSalesTitle: 'Crop Sales Entries (Add Multiple Sales at Different Prices)',
    cpSaleDateLabel: 'Sale Date',
    cpSaleQtyLabel: 'Quantity Sold',
    cpSaleUnitLabel: 'Unit',
    cpSalePricePerUnitLabel: 'Selling Price per Unit (₹)',
    cpSaleTotalLabel: 'Sale Amount (₹)',
    cpSaleNoteLabel: 'Buyer / Mandi (Optional)',
    cpAddSaleBtn: 'Add Sale Entry',
    cpAdditionalIncomeLabel: 'Additional Income, if any (₹) — e.g. fodder, husk',
    cpAdditionalIncomeNoteLabel: 'Additional Income Details',
    cpRunningIncomeLabel: 'Running Total Income',
    cpOversoldWarning: 'Note: Total quantity sold exceeds the total harvested quantity entered.',
    cpReportHeading: '4. Professional Financial Report',
    cpProfitBannerTitle: 'Net Profit Achieved',
    cpLossBannerTitle: 'Net Loss Incurred',
    cpBreakEvenBannerTitle: 'Break-Even (No Profit, No Loss)',
    cpTotalExpensesLabel: 'Total Cultivation Investment',
    cpTotalIncomeLabel: 'Total Income',
    cpCropSalesIncomeLabel: 'Crop Sales Income',
    cpNetProfitLossLabel: 'Net Profit / Loss',
    cpCostPerAcreLabel: 'Cost per Acre',
    cpCostPerQuintalLabel: 'Cost per Quintal',
    cpAvgSellingPriceLabel: 'Average Selling Price',
    cpProfitPerAcreLabel: 'Profit / Loss per Acre',
    cpProfitMarginLabel: 'Profit Margin',
    cpBreakEvenPriceLabel: 'Break-Even Selling Price',
    cpHarvestedTotalLabel: 'Total Harvested Quantity',
    cpSoldTotalLabel: 'Total Quantity Sold',
    cpRemainingStockLabel: 'Remaining Stock',
    cpExpenseBreakdownTitle: 'Complete Expense Breakdown',
    cpChartExpenseShareTitle: 'Expense Distribution Chart',
    cpChartIncomeVsExpenseTitle: 'Income vs. Expenses Chart',
    cpPerQuintalUnit: 'per quintal',
    cpPerAcreUnit: 'per acre',
    cpSaveRecordBtn: 'Save Report to Account',
    cpUpdateRecordBtn: 'Update Saved Report',
    cpDownloadPdfBtn: 'Download PDF Report',
    cpNewCalculationBtn: 'Start New Calculation',
    cpSavedSuccessMsg: 'Crop profit report saved privately to your account.',
    cpUpdatedSuccessMsg: 'Crop profit report updated successfully.',
    cpValidationMissingMsg: 'Please enter the Farmer Name and Crop Name before saving.',
    cpSavedRecordsTitle: 'Your Private Saved Crop Records',
    cpSavedRecordsEmpty: 'No saved crop profit records yet.',
    cpEditRecordBtn: 'Edit',
    cpLoadToReportBtn: 'View Report',
    cpDeleteRecordBtn: 'Delete',
    cpConfirmDeleteMsg: 'Are you sure you want to delete this private crop profit report?',
    cpComparisonTitle: 'Compare Previous Crop Seasons',
    cpComparisonHint: 'Select 2 or more saved seasons below to compare side-by-side.',
    cpSelectToCompareLabel: 'Include in comparison',
    cpNoCompareRecordsMsg: 'Save and select at least two crop records to compare seasons.',
    cpTotalRecordsCount: 'Saved Records',
    latestUpdatesHeading: 'Latest Updates / News & Achievements',
    latestUpdatesSub: 'Official village updates, agricultural news, photo galleries, and guidance videos',
    noLatestUpdatesYet: 'No updates or posts have been published yet.',
    adminTabManagePosts: 'Manage Posts',
    managePostsTitle: 'Manage Posts',
    managePostsDesc:
      'Create, edit, publish, unpublish, or save drafts with multiple captioned images and videos.',
    createAdminPostTitle: 'Create New Post',
    editAdminPostTitle: 'Edit Post',
    postTitleLabel: 'Post Title',
    postTitlePlaceholder: 'Enter a clear post title...',
    postDescLabel: 'Post Text / Description',
    postDescPlaceholder: 'Write full details, news, or guidance for farmers...',
    uploadImagesBtn: 'Upload Images',
    uploadVideoBtn: 'Upload Video',
    uploadingMediaText: 'Uploading media... Please wait.',
    imageCaptionPlaceholder: 'Add caption below this image (optional)...',
    removeVideoBtn: 'Remove Video',
    publishPostActionBtn: 'Publish',
    saveDraftActionBtn: 'Save as Draft',
    updatePostActionBtn: 'Save Changes',
    postPublishedStatus: 'Published',
    postDraftStatus: 'Draft',
    postPublishedSuccessMsg: 'Post published successfully.',
    postDraftSavedMsg: 'Post saved as draft.',
    postUpdatedSuccessMsg: 'Post updated successfully.',
    postConfirmDeleteMsg: 'Are you sure you want to delete this post?',
    noAdminPostsYet: 'No admin posts created yet.',
    imagesCountLabel: 'images',
    videoIncludedLabel: 'Video',
    closeLightboxBtn: 'Close',
    viewFullImageBtn: 'View Full Image',
    authorNameLabel: 'Author Name',
    multilingualCaptionsToggle: 'Add Marathi / Hindi / English Captions (Optional)',
  },
};
