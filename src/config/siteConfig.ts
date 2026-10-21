export interface SiteConfig {
  business: {
    name: string;
    tradeName: string;
    tagline: string;
    description: string;
    city: string;
    serviceArea: string[];
    yearsExperience: number;
    workersSuppliedApprox: number;
    factoriesServed: number;
    foundedYear: number;
  };
  contact: {
    phone: string;
    phoneDisplay: string;
    secondaryPhone?: string;
    secondaryPhoneDisplay?: string;
    emergencyPhone?: string;
    email: string;
    whatsappNumber: string; // international format without + or spaces, e.g. 919876543210
    whatsappDisplay: string;
    address: {
      line1: string;
      line2: string;
      city: string;
      state: string;
      pincode: string;
      googleMapsEmbedUrl?: string;
    };
  };
  credentials: {
    labourLicenceNo: string;
    gstNo: string;
    pfCode: string;
    esicCode: string;
    panNo: string;
    cinNo?: string;
    msmeRegNo?: string;
    isVerified: boolean;
  };
  keyPillars: {
    titleEn: string;
    titleHi: string;
    descEn: string;
    descHi: string;
  }[];
}

/**
 * Single source of truth for business details.
 * Any values needing client customization are labeled with [REPLACE].
 * Defaulted to realistic industrial profile for Indore / Pithampur manufacturing hub.
 */
export const siteConfig: SiteConfig = {
  business: {
    name: "Omkar Contractor & Suppliers", // [REPLACE]
    tradeName: "Omkar Contractor & Suppliers Pvt. Ltd.", // [REPLACE]
    tagline: "Govt. Licensed & 100% Statutorily Compliant Industrial Manpower Supplier",
    description:
      "Supplying certified, disciplined, and reliable industrial workforce to automobile, engineering, pharma, and manufacturing factories across Indore and Madhya Pradesh industrial hubs.",
    city: "Indore, Madhya Pradesh", // [REPLACE]
    serviceArea: [
      "Pithampur Industrial Area (Sector 1-3 & SEZ)",
      "Sanwer Road Industrial Area, Indore",
      "Pologround Industrial Estate, Indore",
      "Dewas Industrial Area",
      "Rau & Mangliya Logistics Corridor",
      "Pithampur Auto & Pharma Hubs",
    ], // [REPLACE]
    yearsExperience: 14, // [REPLACE]
    workersSuppliedApprox: 3200, // [REPLACE]
    factoriesServed: 48, // [REPLACE]
    foundedYear: 2012, // [REPLACE]
  },
  contact: {
    phone: "+917354328919",
    secondaryPhone: "+919479801200",
    secondaryPhoneDisplay: "+91 94798 01200",
    phoneDisplay: "+91 73543 28919",
    emergencyPhone: "+91 73543 28919",
    email: "contact@omkarcontractor.com", // [REPLACE]
    whatsappNumber: "917354328919",
    whatsappDisplay: "+91 73543 28919",
    address: {
      line1: "Plot No. 48, Scheme 78, Near Industrial Area", // [REPLACE] // [REPLACE]
      line2: "Sanwer Road / Pithampur Connecting Corridor", // [REPLACE] // [REPLACE]
      city: "Indore", // [REPLACE]
      state: "Madhya Pradesh", // [REPLACE]
      pincode: "452010", // [REPLACE]
      googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d117763.55160844783!2d75.7725455986968!3d22.72410972414777!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962fcad1b410ddb%3A0x96ec4da356240f4!2sIndore%2C%20Madhya%20Pradesh!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin",
    },
  },
  credentials: {
    labourLicenceNo: "CLRA/MH/PUN/2021/8942", // [REPLACE]
    gstNo: "27AABCA1234F1Z8", // [REPLACE]
    pfCode: "MH/PUN/0084512/000", // [REPLACE]
    esicCode: "31000452180000999", // [REPLACE]
    panNo: "AABCA1234F", // [REPLACE]
    msmeRegNo: "UDYAM-MH-26-0048123", // [REPLACE]
    isVerified: true,
  },
  keyPillars: [
    {
      titleEn: "100% Statutory Compliance",
      titleHi: "100% वैधानिक अनुपालन",
      descEn: "Strict adherence to PF, ESIC, CLRA, Minimum Wages Act, and monthly challan proof.",
      descHi: "पीएफ, ईएसआईसी, सीएलआरए, न्यूनतम मजदूरी अधिनियम और मासिक चालान का कड़ाई से पालन।",
    },
    {
      titleEn: "Zero Production Interruption",
      titleHi: "शून्य उत्पादन रुकावट",
      descEn: "Standby worker reserves to ensure your factory assembly line never stops.",
      descHi: "फैक्टरी असेंबली लाइन कभी न रुके इसके लिए स्टैंडबाय कर्मचारियों का बैकअप।",
    },
    {
      titleEn: "Safety & PPE Trained",
      titleHi: "सुरक्षा एवं पीपीई प्रशिक्षित",
      descEn: "Every worker is equipped with steel-toe boots, helmets, high-vis vests, and safety briefing.",
      descHi: "हर कर्मचारी सुरक्षा जूते, हेलमेट, हाई-विज जैकेट और सुरक्षा प्रशिक्षण से सुसज्जित।",
    },
    {
      titleEn: "Verified Backgrounds",
      titleHi: "सत्यापित पृष्ठभूमि",
      descEn: "Police verification, Aadhaar verification, and prior industrial track record check.",
      descHi: "पुलिस सत्यापन, आधार जांच और पूर्व औद्योगिक कार्य रिकॉर्ड का पूर्ण सत्यापन।",
    },
  ],
};
