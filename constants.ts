import { DayModule, SupplyItem, Badge } from './types';

export const INITIAL_DAYS: DayModule[] = [
  {
    id: 0,
    title: "Preparation Phase",
    titleHi: "तैयारी का चरण",
    description: "Gather materials and setup your workspace.",
    isLocked: false,
    isCompleted: false,
    tasks: [
      { id: 't0-1', label: "Gather Stationery (Pencils, Paper)", labelHi: "लेखन सामग्री इकट्ठा करें", type: 'checklist', completed: false },
      { id: 't0-2', label: "Prepare Clay & Foil", labelHi: "मिट्टी और पन्नी तैयार करें", type: 'checklist', completed: false },
      { id: 't0-3', label: "Setup Camera/Phone on Tripod", labelHi: "कैमरा/फोन को ट्राइपॉड पर सेट करें", type: 'checklist', completed: false },
      { id: 't0-4', label: "Clear a Table for Workspace", labelHi: "कार्यक्षेत्र के लिए एक मेज साफ करें", type: 'checklist', completed: false }
    ]
  },
  {
    id: 1,
    title: "Orientation & Inspiration",
    titleHi: "परिचय और प्रेरणा",
    description: "Introduction to history and examples.",
    isLocked: false,
    isCompleted: false,
    tasks: [
      { id: 't1-1', label: "Watch History of Stop Motion", labelHi: "स्टॉप मोशन का इतिहास देखें", type: 'video', completed: false },
      { id: 't1-2', label: "Analyze an Example", labelHi: "उदाहरण का विश्लेषण करें", type: 'upload', completed: false }
    ]
  },
  {
    id: 2,
    title: "Scripting & Storyboarding",
    titleHi: "स्क्रिप्टिंग और स्टोरीबोर्डिंग",
    description: "Drafting your story and shots. Learn how to structure a narrative and plan your visual sequence.",
    isLocked: false, // Unlocked as requested
    isCompleted: false,
    tasks: [
      { id: 't2-1', label: "Read: The 3-Act Structure", labelHi: "पढ़ें: 3-अंक संरचना", type: 'reading', completed: false },
      { id: 't2-2', label: "Draft a 3-sentence script", labelHi: "3-वाक्य की स्क्रिप्ट लिखें", type: 'upload', completed: false },
      { id: 't2-3', label: "Sketch 6 Storyboard Panels", labelHi: "6 स्टोरीबोर्ड पैनल स्केच करें", type: 'upload', completed: false }
    ]
  },
  {
    id: 3,
    title: "Set, Prop & Character",
    titleHi: "सेट, प्रॉप और चरित्र निर्माण",
    description: "Building the physical world.",
    isLocked: true,
    isCompleted: false,
    tasks: [
      { id: 't3-1', label: "Build Character Armature", labelHi: "चरित्र का ढांचा बनाएं", type: 'checklist', completed: false }
    ]
  },
  {
    id: 4,
    title: "Animation Capture",
    titleHi: "एनीमेशन कैप्चर",
    description: "Lights, Camera, Action!",
    isLocked: true,
    isCompleted: false,
    tasks: [
      { id: 't4-1', label: "Shoot Test Animation", labelHi: "टेस्ट एनीमेशन शूट करें", type: 'upload', completed: false }
    ]
  },
  {
    id: 5,
    title: "Post Production",
    titleHi: "पोस्ट प्रोडक्शन",
    description: "Editing and Sound.",
    isLocked: true,
    isCompleted: false,
    tasks: [
      { id: 't5-1', label: "Add Sound Effects", labelHi: "ध्वनि प्रभाव जोड़ें", type: 'checklist', completed: false }
    ]
  },
  {
    id: 6,
    title: "Showcase & Reflection",
    titleHi: "प्रदर्शन और चिंतन",
    description: "Share your work with the world.",
    isLocked: true,
    isCompleted: false,
    tasks: [
      { id: 't6-1', label: "Upload Final Film", labelHi: "अंतिम फिल्म अपलोड करें", type: 'upload', completed: false }
    ]
  }
];

export const SUPPLIES_DATA: SupplyItem[] = [
  { id: 's1', name: "Stationery", nameHi: "लेखन सामग्री", icon: "pencil", hasItem: false },
  { id: 's2', name: "Clay", nameHi: "मिट्टी", icon: "box", hasItem: false },
  { id: 's3', name: "Foil", nameHi: "पन्नी", icon: "scroll", hasItem: false },
  { id: 's4', name: "Cardboard", nameHi: "गत्ता", icon: "layers", hasItem: false },
  { id: 's5', name: "Tripod", nameHi: "ट्राइपॉड", icon: "camera-mount", hasItem: false },
  { id: 's6', name: "Camera", nameHi: "कैमरा", icon: "camera", hasItem: false },
  { id: 's7', name: "Lights", nameHi: "लाइट्स", icon: "lamp", hasItem: false },
  { id: 's8', name: "Laptop", nameHi: "लैपटॉप", icon: "laptop", hasItem: false },
];

export const BADGES_DATA: Badge[] = [
  { id: 'b1', name: "First Frame", icon: "frame", unlocked: true, description: "Completed Day 0" },
  { id: 'b2', name: "Storyteller", icon: "book", unlocked: false, description: "Uploaded a script" },
  { id: 'b3', name: "Smooth Operator", icon: "film", unlocked: false, description: "12fps achieved" },
  { id: 'b4', name: "Festival Ready", icon: "trophy", unlocked: false, description: "Finished the workshop" },
];