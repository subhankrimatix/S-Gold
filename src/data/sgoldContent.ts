export interface KaratRate {
  id: string;
  karat: string;
  purityLabel: string;
  purityPct: number;
  ratePerGram: number;
  delta: string;
  description: string;
}

export interface BranchInfo {
  name: string;
  address: string;
  phone: string;
  tag?: string;
}

export interface CityInfo {
  slug: "tirupati" | "warangal" | "karimnagar";
  city: string;
  headline: string;
  regions: string[];
  branches: {
    title: string;
    address: string;
    phone: string;
    hours: string;
  }[];
  testimonials: {
    quote: string;
    name: string;
    initial: string;
  }[];
}

export const CONTACT_DETAILS = {
  primaryPhone: "+91 99969 09999",
  primaryTel: "tel:+919996909999",
  secondaryPhones: "+91 91664 64916 / +91 77710 77720",
  email: "support@s-gold.in",
  hours: "Mon – Sun : 9:00 AM to 9:00 PM",
  headOffice:
    "Plot No. 6-2-198/3, Siva Sai Nilayam, Khairatabad Rd, opp. SBI Bank, Hyderabad, Telangana 500004",
};

export const KARAT_RATES: KaratRate[] = [
  {
    id: "24k",
    karat: "24K",
    purityLabel: "99.9% Pure",
    purityPct: 99.9,
    ratePerGram: 7860,
    delta: "+0.8%",
    description: "24K bullion coins, minted bars & pure investment gold",
  },
  {
    id: "22k",
    karat: "22K",
    purityLabel: "91.6% Hallmarked",
    purityPct: 91.6,
    ratePerGram: 7210,
    delta: "+0.7%",
    description: "BIS 916 bridal, temple & everyday Indian jewellery",
  },
  {
    id: "20k",
    karat: "20K",
    purityLabel: "83.3% Standard",
    purityPct: 83.3,
    ratePerGram: 6550,
    delta: "+0.6%",
    description: "Heritage ornaments & regional crafted gold",
  },
  {
    id: "18k",
    karat: "18K",
    purityLabel: "75.0% Fine",
    purityPct: 75.0,
    ratePerGram: 5895,
    delta: "+0.5%",
    description: "Studded diamond mountings, rose & white gold",
  },
  {
    id: "14k",
    karat: "14K",
    purityLabel: "58.5% Alloy",
    purityPct: 58.5,
    ratePerGram: 4595,
    delta: "+0.4%",
    description: "Modern daily-wear chains & watch bezels",
  },
];

export const BULLION_TREND_7D = [
  { label: "Day 1", price: 7115 },
  { label: "Day 2", price: 7140 },
  { label: "Day 3", price: 7128 },
  { label: "Day 4", price: 7165 },
  { label: "Day 5", price: 7180 },
  { label: "Day 6", price: 7195 },
  { label: "Today", price: 7210 },
];

export const BULLION_TREND_30D = [
  { label: "D-29", price: 6940 },
  { label: "D-25", price: 6975 },
  { label: "D-21", price: 6955 },
  { label: "D-17", price: 7020 },
  { label: "D-13", price: 7060 },
  { label: "D-09", price: 7090 },
  { label: "D-05", price: 7145 },
  { label: "D-02", price: 7185 },
  { label: "Today", price: 7210 },
];

export const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Initial Consultation",
    description: "Bring your gold to any trusted S Gold branch.",
  },
  {
    step: "02",
    title: "Precision XRF Testing",
    description: "We scan your gold precisely with XRF without melting.",
  },
  {
    step: "03",
    title: "Live Rate Valuation",
    description: "We provide an exact payout estimate at live market rates.",
  },
  {
    step: "04",
    title: "Secure Processing",
    description: "Fast, secure KYC paperwork handled digitally.",
  },
  {
    step: "05",
    title: "Instant Payout",
    description: "Your payout is issued within 15 minutes via cash, UPI, or RTGS.",
  },
];

export const SEVEN_COMMITMENTS = [
  { num: "01", text: "Certified and expert gold buyers." },
  { num: "02", text: "Free evaluation of your jewellery." },
  { num: "03", text: "Spot cash offer or payment through RTGS / IMPS as per your requirement." },
  { num: "04", text: "Free consultation through phone or online mode." },
  { num: "05", text: "Each transaction is handled with privacy and security." },
  { num: "06", text: "No damage or melting of gold jewellery." },
  { num: "07", text: "We do not remove beads or stones for evaluation." },
];

export const DOCUMENTS_REQUIRED = [
  {
    code: "ID PROOF",
    title: "Original Identity Proof",
    detail: "Aadhaar Card, PAN Card, or Passport (Government Issued ID).",
  },
  {
    code: "ADDRESS",
    title: "Address Proof",
    detail: "Voter ID, Electricity Bill, or Gas Connection Bill.",
  },
  {
    code: "INVOICE",
    title: "Original Invoice",
    detail: "Original gold purchase bill if available (helps in better valuation).",
  },
  {
    code: "BANKING",
    title: "Bank Details",
    detail: "Bank Passbook or Cancelled Cheque for instant RTGS/IMPS transfer.",
  },
];

export const HYDERABAD_BRANCHES: BranchInfo[] = [
  {
    name: "Khairatabad (Head Office)",
    address: "Plot No. 6-2-198/3, Siva Sai Nilayam, Khairatabad, Hyderabad. Opposite SBI Bank",
    phone: "+91 99969 09999",
    tag: "Head Office",
  },
  {
    name: "Kukatpally",
    address: "H.No. 5-1-27/2, 1st Floor, Near BJP Office, Beside Crystal Beauty and Wellness Spa, Kukatpally, Hyderabad. Opposite Reliance Digital",
    phone: "+91 77710 77720",
  },
  {
    name: "Jubilee Hills",
    address: "2nd Floor, Empire Square Building, Rd No-36, Jubilee Hills, Hyderabad, Telangana 500033",
    phone: "+91 91664 64916",
  },
  {
    name: "Manikonda",
    address: "1st Floor, Shop no. 8, 8-1-284/OU/144, O U Colony, Shaikpet, Manikonda, Hyderabad. Opposite Trusmile Dental Care",
    phone: "+91 99969 09999",
  },
  {
    name: "Nallagandla",
    address: "H.No. 5-5, 1st Floor, Adarsh Nagar Colony, Serilingampally Mandal, Hyderabad. Opposite Sancta Maria International School",
    phone: "+91 99969 09999",
  },
  {
    name: "AS Rao Nagar",
    address: "1-1-261/119, Srinivas Nagar, Kapra, ECIL Post, Hyderabad, Telangana 500062",
    phone: "+91 99969 09999",
  },
  {
    name: "Dilshuknagar",
    address: "Pillar no 4-102, 1st Floor, Sathya Sadhan, Durga Nagar, Krishna Nagar, Dilshuknagar, Hyderabad, Telangana 500060",
    phone: "+91 99969 09999",
  },
  {
    name: "Uppal",
    address: "H.No. 10-26/1, 1st Floor, Opp. Sai Jyothi Eye Hospital, Uppal Main road, Hyderabad, Telangana 500039",
    phone: "+91 99969 09999",
  },
  {
    name: "Vanasthalipuram",
    address: "# 5-5-303, Plot No. 136, Ground Floor, Next to Tupperware Shop, Opp. to Vijaya Diagnostic Center, Vanasthalipuram, Hyderabad, Telangana 500070",
    phone: "+91 99969 09999",
  },
  {
    name: "Anandbagh",
    address: "H.No. 23-216, 1st Floor, Above Optical Planet, RK Nagar, Anand Bagh X Road, Malkajgiri, Hyderabad, Telangana 500047",
    phone: "+91 99969 09999",
  },
  {
    name: "Bowenpally",
    address: "Shop no. 10, 1st Floor, Above Mahaveera Tiffins & Meals, PNR Complex, Opp. Kotak Mahindra Bank, Thadbun, Bowenpally, Hyderabad, Telangana 500011",
    phone: "+91 99969 09999",
  },
  {
    name: "Karwan",
    address: "Jaffar Guda, Satnarayan Nagar, Karwan, Hyderabad, Telangana 500006",
    phone: "+91 99969 09999",
  },
  {
    name: "Shamshabad",
    address: "H.No. 22-57/1/E/D, Above Radhe Tiles & Sanitary, Rallaguda, Shamshabad Village, Hyderabad, Telangana 501218",
    phone: "+91 99969 09999",
  },
  {
    name: "Somajiguda",
    address: "Plot 6, 3-1104/1, 2nd Floor, Priya Apartment, Ayyappa Temple Rd, Somajiguda, Hyderabad, Telangana 500082",
    phone: "+91 99969 09999",
  },
  {
    name: "Narsingi",
    address: "Shop no 2, 1st Floor, Narsingi X Road, Manchirevula, Opp. Muthoot Fincorp, Hyderabad, Telangana 500075",
    phone: "+91 99969 09999",
  },
  {
    name: "Chakripuram",
    address: "H.No. 1-10-218/7, 1st Floor, Shutter No.1, Above Sri Raja Rajeshwari Book Depot, Chakripuram, Kushaiguda, ECIL Post, Hyderabad, Telangana 500062",
    phone: "+91 99969 09999",
  },
  {
    name: "Habsiguda",
    address: "#1-7-40/3, 1st Floor, Above IFB Point, Opp. Axis Bank, Street No.8, Habsiguda, Hyderabad, Telangana 500017",
    phone: "+91 99969 09999",
  },
  {
    name: "Champapet",
    address: "H No. 9-5-1, Survey No 1 to 7 Ward No.5, Block No.9, 1st Floor Beside D Mart, Upstair Medplus, Opp. to Union Bank of India, Saroornagar Mandal, Champapet, Hyderabad, Telangana 500079",
    phone: "+91 99969 09999",
  },
  {
    name: "Suchitra",
    address: "H No. 6-27, Vennelagudda, Opp. to FB Cakes, Next to Green Trends Building, Suchitra Road, Quthubullapur, Hyderabad, Telangana 500067",
    phone: "+91 99969 09999",
  },
  {
    name: "LB Nagar",
    address: "Plot no. 11-14-518/1, 201 2nd Floor, Amritha Pride, Siri Nagar Colony, Above HP Gas Samantha Shiva Sakthi Enterprises, Siris Road, LB Nagar, Hyderabad, Telangana 500074",
    phone: "+91 99969 09999",
  },
];

export const REGIONAL_CITIES: Record<CityInfo["slug"], CityInfo> = {
  tirupati: {
    slug: "tirupati",
    city: "Tirupati",
    headline: "Gold Buyers in Tirupati – Get the Highest Price for Your Gold.",
    regions: ["Tirupati City", "Renigunta", "Tiruchanur", "Chandragiri"],
    branches: [
      {
        title: "Tirupati Branch",
        address:
          "Jagjeevan Ram Park, 19-12/1-6, Bairagipatteda Rd, beside Sri Padmavathi Foods, opp. Sri Babu, Kesavayana Gunta, Bairagi patteda, Tirupati, Andhra Pradesh 517501",
        phone: "099969 09999",
        hours: "Mon - Sun : 9am to 9pm",
      },
    ],
    testimonials: [
      {
        quote: "Best gold buyers in Tirupati. Got more price than other shops!",
        name: "John",
        initial: "J",
      },
      {
        quote: "Very transparent process and quick payment",
        name: "Anbu",
        initial: "A",
      },
    ],
  },
  warangal: {
    slug: "warangal",
    city: "Warangal",
    headline: "Gold Buyers in Warangal – Get the Highest Price for Your Gold.",
    regions: ["Hanamakonda", "Kazipet", "Bollikunta", "Arepally", "Inavolu"],
    branches: [
      {
        title: "Warangal Branch",
        address:
          "Shop no 3, First Floor, 8-10-31, Jayaprakash Narayan Road, opposite DCB Bank, above Sangeeta Mobiles, Nandayya Gari Compound, Girmajipet, Warangal, Telangana 506002",
        phone: "099969 09999",
        hours: "Mon - Sun : 9am to 9pm",
      },
      {
        title: "Hanamakonda Branch",
        address:
          "2-2-375, Plot No. 2, Beside Warangal 3D & Arts Studio, 1st Floor, Adjacent to Mee Seva, Kishanpura, Naim Nagar, Hanamkonda, Telangana 506001",
        phone: "099969 09999",
        hours: "Mon - Sun : 9am to 9pm",
      },
    ],
    testimonials: [
      {
        quote: "Best gold buyers in Warangal. Got more price than other shops!",
        name: "John",
        initial: "J",
      },
      {
        quote: "Very transparent process and quick payment",
        name: "Anbu",
        initial: "A",
      },
    ],
  },
  karimnagar: {
    slug: "karimnagar",
    city: "Karimnagar",
    headline: "Gold Buyers in Karimnagar – Get the Highest Price for Your Gold.",
    regions: ["Mukarampura", "Vavilalapally", "Chintakunta", "Hussainipura"],
    branches: [
      {
        title: "Karimnagar Branch",
        address:
          "Shop No. 2, 1St Floor, H. No. 7-1-36, above Kotak Mahindra Bank, opp. ICICI Bank, Mankamma Thota, Karimnagar, Telangana 505001",
        phone: "099969 09999",
        hours: "Mon - Sun : 9am to 9pm",
      },
    ],
    testimonials: [
      {
        quote: "Best gold buyers in Karimnagar. Got more price than other shops!",
        name: "John",
        initial: "J",
      },
      {
        quote: "Very transparent process and quick payment",
        name: "Anbu",
        initial: "A",
      },
    ],
  },
};

export const HOME_FAQS = [
  {
    q: "How is the purity of my gold tested?",
    a: "We use advanced German-technology XRF testing machines to check the purity of your gold right in front of you without the need to melt or damage it, ensuring 100% transparency.",
  },
  {
    q: "How long does the payment process take?",
    a: "Typical evaluation and settlement take around 15 minutes. Once you accept our live market-linked quote, payment is issued immediately via Cash (within statutory limits), UPI, IMPS, or RTGS.",
  },
  {
    q: "What documents do I need to sell my gold?",
    a: "Please carry valid government-issued photo ID (Aadhaar, PAN, or Passport), address proof, bank details for RTGS/IMPS transfers, and your original purchase invoice if available.",
  },
  {
    q: "Do you buy pledged gold?",
    a: "Yes. If your gold is pledged at a bank, pawnshop, or pawnbroker, our executive accompanies you, clears your pending loan dues directly, releases your ornaments, and pays you the remaining value in instant cash or bank transfer.",
  },
  {
    q: "Is there any hidden fee?",
    a: "No hidden service charges or commissions. Evaluation is completely free with zero obligation, and every line of the valuation math is explained upfront before you proceed.",
  },
];

export const HOME_TESTIMONIALS = [
  {
    title: "Smooth and trustworthy",
    quote:
      "The gold valuation process was clearly explained and the staff made the entire experience feel safe and transparent.",
    author: "Hyderabad Customer",
  },
  {
    title: "Fast payout",
    quote:
      "I was surprised by how fast the process was. Everything felt premium, clear, and well organized.",
    author: "Verified Visitor",
  },
  {
    title: "Easy gold selling experience",
    quote:
      "Clean process, no confusion, and a much better overall experience than expected.",
    author: "Walk-in Customer",
  },
];

export const BLOG_POSTS = [
  {
    category: "Guides",
    date: "April 10, 2026",
    title: "How to check gold purity at home before selling",
    excerpt:
      "Learn the easy and safe methods to get an idea of your gold's purity before you take it to a professional buyer.",
    readTime: "4 min read",
    points: [
      "Inspect BIS 916, 750, or 585 hallmark stamps under bright light using a simple magnifier.",
      "Perform a gentle non-magnetic check—pure gold is non-magnetic and will not attract to a strong neodymium magnet.",
      "Avoid abrasive acid kits at home; bring pieces to an XRF counter for exact elemental percentages without scratching.",
    ],
  },
  {
    category: "Technology",
    date: "March 25, 2026",
    title: "Why XRF testing is the most secure way to value gold",
    excerpt:
      "Discover why melting gold is a thing of the past and how XRF machines preserve your jewelry.",
    readTime: "5 min read",
    points: [
      "X-Ray Fluorescence reads gold, silver, copper, and palladium percentages in seconds without heat or chemicals.",
      "You watch the live digital spectrum readout directly on screen alongside our specialist.",
      "Zero melting loss means if you decide not to sell, your ornament leaves untouched in its exact original state.",
    ],
  },
  {
    category: "Finance",
    date: "March 15, 2026",
    title: "A step-by-step guide to releasing pledged gold",
    excerpt:
      "Stuck with high pawnbroker interest rates? Here is how to legally and safely release and sell your pledged gold.",
    readTime: "6 min read",
    points: [
      "Share your bank or financier pledge receipt and outstanding loan balance with an S Gold advisor.",
      "Our executive accompanies you to the lender, settles the closure amount directly, and retrieves your sealed gold.",
      "Back at our branch, we perform live XRF testing and immediately transfer the remaining equity to you.",
    ],
  },
];
