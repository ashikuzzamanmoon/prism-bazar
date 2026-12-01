import React from "react";
import type { Metadata } from "next";
import {
  CheckCircle2,
  Building2,
  ShoppingBag,
  CreditCard,
  Truck,
  UserCheck,
  Download,
  ShieldAlert,
  Scale,
  Mail,
  FileText,
} from "lucide-react";

export const metadata: Metadata = {
  title: "শর্তাবলী (Terms & Conditions) | প্রিজম বাজার",
  description:
    "প্রিজম বাজারের ওয়েবসাইট ব্যবহার, অর্গানিক খাদ্যপণ্য ও শিক্ষা সামগ্রী ক্রয়, পেমেন্ট ও ডেলিভারি সংক্রান্ত শর্তাবলী।",
};

const TermsOfServicePage = () => {
  const lastUpdated = "১ ডিসেম্বর, ২০২৬";

  const sections = [
    {
      id: "acceptance",
      icon: <CheckCircle2 className="w-6 h-6 text-primary" />,
      title: "১. শর্তাবলীর স্বীকৃতি",
      content: (
        <p className="text-muted-foreground leading-relaxed">
          প্রিজম বাজার (prismbazar.com) ওয়েবসাইট ব্যবহার এবং এখান থেকে কোনো পণ্য বা ডিজিটাল শিট অর্ডার করার মাধ্যমে আপনি নিচের সকল শর্তাবলী ও নীতিমালার সাথে সম্মত হচ্ছেন। এই শর্তাবলীর কোনো অংশে আপনার অসম্মতি থাকলে অনুগ্রহ করে ওয়েবসাইটটি ব্যবহার থেকে বিরত থাকুন।
        </p>
      ),
    },
    {
      id: "company-info",
      icon: <Building2 className="w-6 h-6 text-primary" />,
      title: "২. প্রতিষ্ঠানের পরিচিতি",
      content: (
        <div className="bg-muted/30 border border-border rounded-xl p-5 shadow-sm">
          <ul className="space-y-4">
            <li className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-4 border-b border-border/50 pb-3">
              <span className="font-semibold text-foreground sm:w-1/3">
                প্রতিষ্ঠানের নাম
              </span>
              <span className="text-muted-foreground sm:w-2/3">
                প্রিজম বাজার (Prism Bazar)
              </span>
            </li>
            <li className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-4 border-b border-border/50 pb-3">
              <span className="font-semibold text-foreground sm:w-1/3">
                কার্যক্ষেত্র
              </span>
              <span className="text-muted-foreground sm:w-2/3">
                খাঁটি অর্গানিক খাদ্যপণ্য এবং শিক্ষা উপকরণ (প্রিন্টেড বই ও ডিজিটাল PDF শিট)
              </span>
            </li>
            <li className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-4 border-b border-border/50 pb-3">
              <span className="font-semibold text-foreground sm:w-1/3">
                হেল্পলাইন ও ইমেইল
              </span>
              <span className="text-muted-foreground sm:w-2/3">
                +88 01712-714334 | prismbazaronline@gmail.com
              </span>
            </li>
            <li className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-4">
              <span className="font-semibold text-foreground sm:w-1/3">
                কার্যালয়ের ঠিকানা
              </span>
              <span className="text-muted-foreground sm:w-2/3">
                আলমপুর চৌরাস্তা, কাজীপুর, সিরাজগঞ্জ,
                <br />
                রাজশাহী বিভাগ, বাংলাদেশ
              </span>
            </li>
          </ul>
        </div>
      ),
    },
    {
      id: "products",
      icon: <ShoppingBag className="w-6 h-6 text-primary" />,
      title: "৩. পণ্যের তথ্য, মান ও প্রাপ্যতা",
      content: (
        <div className="space-y-6">
          <p className="text-muted-foreground leading-relaxed">
            আমরা প্রতিটি অর্গানিক খাদ্যপণ্য (যেমন: মধু, গাওয়া ঘি, ঘানিভাঙা সরিষার তেল, বাদাম-খেজুর) এবং শিক্ষা উপকরণের সঠিক বিবরণ, মূল্য ও স্টক তথ্য দেওয়ার সর্বোচ্চ চেষ্টা করি। তবে প্রয়োজনভেদে প্রিজম বাজার নিচের অধিকারগুলো সংরক্ষণ করে:
          </p>
          <ul className="space-y-3">
            {[
              "বাজারদর ও উৎপাদনের ওপর ভিত্তি করে পূর্ব ঘোষণা ছাড়াই পণ্যের মূল্য বা বিবরণ হালনাগাদ করা।",
              "মৌসুমি প্রাপ্যতা সাপেক্ষে কোনো অর্গানিক পণ্যের স্টক সীমিত রাখা বা সাময়িকভাবে বন্ধ রাখা।",
              "সন্দেহজনক বা অস্বাভাবিক বাল্ক অর্ডার যাচাই সাপেক্ষে বাতিল বা সীমিত করা।",
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 text-muted-foreground">
                <div className="mt-2 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>

          <div className="bg-emerald-500/5 dark:bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4 flex gap-3 items-start shadow-sm mt-4">
            <ShoppingBag className="w-5 h-5 text-emerald-700 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
            <p className="text-emerald-900 dark:text-emerald-300/90 text-sm md:text-base leading-relaxed">
              প্রতিটি পণ্যের স্টক পরিমাণ পণ্যের বিবরণ পেজে দেখা যায়। প্রাকৃতিক ও অর্গানিক খাদ্যে মৌসুমভেদে রঙ বা ঘ্রাণে সামান্য প্রাকৃতিক পার্থক্য থাকতে পারে, যা শতভাগ খাঁটিত্বেরই পরিচায়ক।
            </p>
          </div>
        </div>
      ),
    },
    {
      id: "ordering",
      icon: <CreditCard className="w-6 h-6 text-primary" />,
      title: "৪. অর্ডার ও পেমেন্ট পদ্ধতি",
      content: (
        <div className="space-y-6">
          <p className="text-muted-foreground leading-relaxed">
            অর্ডার প্লেস করার সময় সঠিক নাম, সক্রিয় মোবাইল নম্বর এবং নির্ভুল ডেলিভারি ঠিকানা প্রদান করা গ্রাহকের দায়িত্ব। প্রিজম বাজারে নিচের ৩টি মাধ্যমে পেমেন্ট গ্রহণ করা হয়:
          </p>
          <ul className="space-y-3">
            {[
              "ক্যাশ অন ডেলিভারি (Cash on Delivery): ফিজিক্যাল অর্গানিক পণ্য ও প্রিন্টেড বই হাতে পেয়ে মূল্য পরিশোধের সুবিধা।",
              "বিকাশ ম্যানুয়াল (Send Money): আমাদের অফিসিয়াল পার্সোনাল নম্বর 01712714334-এ Send Money করে সঠিক ট্রানজেকশন আইডি (TrxID) জমা দেওয়া।",
              "নগদ ম্যানুয়াল (Send Money): একইভাবে 01712714334 নম্বরে Send Money করে TrxID জমা দেওয়া।",
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 text-muted-foreground">
                <CheckCircle2 className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>

          <div className="bg-green-500/5 dark:bg-green-500/10 border border-green-500/20 rounded-xl p-5 shadow-sm">
            <h4 className="font-semibold text-green-800 dark:text-green-400 mb-2 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" /> চেকআউট ও পেমেন্ট ভেরিফিকেশন
            </h4>
            <p className="text-green-700/90 dark:text-green-300/90 leading-relaxed text-sm md:text-base">
              ভুয়া বা অকার্যকর TrxID দিয়ে অর্ডার করলে অর্ডারটি স্বয়ংক্রিয়ভাবে বাতিল বলে গণ্য হবে। ডিজিটাল PDF পণ্যের ক্ষেত্রে শুধুমাত্র পেমেন্ট ভেরিফাই হওয়ার পরেই ডাউনলোড লিংক সক্রিয় হয়।
            </p>
          </div>
        </div>
      ),
    },
    {
      id: "digital-products",
      icon: <Download className="w-6 h-6 text-primary" />,
      title: "৫. ডিজিটাল পণ্য (PDF শিট ও নোট) ব্যবহারের শর্ত",
      content: (
        <div className="space-y-4">
          <p className="text-muted-foreground leading-relaxed">
            প্রিজম বাজার থেকে ক্রয়কৃত সকল ডিজিটাল হ্যান্ডনোট, সাজেশন ও PDF শিটের স্বত্বাধিকার (Copyright) প্রিজম বাজার ও সংশ্লিষ্ট শিক্ষকদের।
          </p>
          <ul className="space-y-3">
            {[
              "ক্রয়কৃত ডিজিটাল ফাইল শুধুমাত্র আপনার ব্যক্তিগত পড়াশোনার জন্য ব্যবহারযোগ্য।",
              "আমাদের লিখিত অনুমতি ছাড়া কোনো PDF ফাইল পুনর্বিক্রয়, বাণিজ্যিকভাবে প্রিন্ট, ফেসবুক/টেলিগ্রাম গ্রুপে বা পাবলিকলি শেয়ার করা সম্পূর্ণ নিষিদ্ধ।",
              "ডিজিটাল পণ্যে পেমেন্ট ভেরিফিকেশন সম্পন্ন হয়ে ডাউনলোড লিংক সক্রিয় হয়ে গেলে তা রিফান্ডযোগ্য নয়।",
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 text-muted-foreground">
                <div className="mt-2 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      ),
    },
    {
      id: "delivery",
      icon: <Truck className="w-6 h-6 text-primary" />,
      title: "৬. ডেলিভারি সময়সীমা ও চার্জ",
      content: (
        <div className="bg-muted/30 border border-border rounded-xl p-5 shadow-sm">
          <h3 className="text-lg font-semibold text-foreground mb-4">
            এলাকাভিত্তিক ডেলিভারি সময়
          </h3>
          <ul className="space-y-4 mb-4">
            <li className="flex justify-between items-center py-2 border-b border-border/50">
              <span className="font-medium text-muted-foreground flex items-center gap-2">
                <Truck className="w-4 h-4 text-primary/70" /> সিরাজগঞ্জ সদর ও কাজীপুর (লোকাল ডেলিভারি)
              </span>
              <span className="text-primary font-bold bg-primary/10 px-3 py-1 rounded-full text-sm">
                ১২ - ২৪ ঘণ্টা
              </span>
            </li>
            <li className="flex justify-between items-center py-2 border-b border-border/50">
              <span className="font-medium text-muted-foreground flex items-center gap-2">
                <Truck className="w-4 h-4 text-primary/70" /> সারা বাংলাদেশ (কুরিয়ার সার্ভিস)
              </span>
              <span className="text-primary font-bold bg-primary/10 px-3 py-1 rounded-full text-sm">
                ২ - ৪ কার্যদিবস
              </span>
            </li>
            <li className="flex justify-between items-center py-2">
              <span className="font-medium text-muted-foreground flex items-center gap-2">
                <Download className="w-4 h-4 text-primary/70" /> ডিজিটাল পিডিএফ (PDF)
              </span>
              <span className="text-primary font-bold bg-primary/10 px-3 py-1 rounded-full text-sm">
                তাৎক্ষণিক (পেমেন্ট ভেরিফাই সাপেক্ষে)
              </span>
            </li>
          </ul>
          <p className="text-sm text-muted-foreground/80 italic flex items-start gap-2 pt-2 border-t border-border/50">
            <span className="text-primary">*</span>
            প্রাকৃতিক দুর্যোগ, সরকারি ছুটি বা কুরিয়ার সংক্রান্ত অনিবার্য কারণে ডেলিভারি সময়ে সামান্য পরিবর্তন হতে পারে। ডেলিভারি চার্জ চেকআউটে নির্বাচিত এলাকার ওপর ভিত্তি করে যুক্ত হয়।
          </p>
        </div>
      ),
    },
    {
      id: "responsibilities",
      icon: <UserCheck className="w-6 h-6 text-primary" />,
      title: "৭. ব্যবহারকারীর দায়িত্ব",
      content: (
        <div className="space-y-4">
          <p className="text-muted-foreground mb-2">একজন গ্রাহক হিসেবে আপনি সম্মত হচ্ছেন যে:</p>
          <ul className="space-y-3">
            {[
              "অর্ডার ও অ্যাকাউন্টে সর্বদা সঠিক ও সত্য তথ্য প্রদান করবেন।",
              "আপনার OTP কোড বা অ্যাকাউন্টের নিরাপত্তা নিজ দায়িত্বে রক্ষা করবেন।",
              "কোনো ভুয়া অর্ডার, মিথ্যা TrxID বা ওয়েবসাইটের ক্ষতিসাধনমূলক কার্যকলাপে যুক্ত হবেন না।",
              "ডেলিভারি ম্যানের কাছ থেকে পণ্য বুঝে নেওয়ার সময় প্যাকেজিং ও পরিমাণ যাচাই করে নেবেন।",
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 text-muted-foreground">
                <CheckCircle2 className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      ),
    },
    {
      id: "liability",
      icon: <ShieldAlert className="w-6 h-6 text-primary" />,
      title: "৮. দায়বদ্ধতার সীমা",
      content: (
        <p className="text-muted-foreground leading-relaxed">
          পণ্য ডেলিভারির পর গ্রাহকের অসাবধানতাজনিত সংরক্ষণ ত্রুটি (যেমন: আর্দ্র স্থানে রাখা বা সঠিকভাবে মুখ বন্ধ না করা) থেকে কোনো ক্ষতি হলে কিংবা প্রাকৃতিক ও নিয়ন্ত্রণ-বহির্ভূত পরিস্থিতির কারণে কোনো বিলম্ব ঘটলে প্রিজম বাজার কোনো পরোক্ষ বা আনুষঙ্গিক ক্ষতির জন্য দায়ী থাকবে না।
        </p>
      ),
    },
    {
      id: "governing-law",
      icon: <Scale className="w-6 h-6 text-primary" />,
      title: "৯. প্রযোজ্য আইন",
      content: (
        <p className="text-muted-foreground leading-relaxed">
          এই শর্তাবলী গণপ্রজাতন্ত্রী বাংলাদেশের প্রচলিত আইন অনুযায়ী পরিচালিত ও ব্যাখ্যা করা হবে। যেকোনো মতবিরোধ বা বিরোধ বাংলাদেশের প্রচলিত আইনি কাঠামোর আওতায় সমাধানযোগ্য হবে।
        </p>
      ),
    },
    {
      id: "contact",
      icon: <Mail className="w-6 h-6 text-primary" />,
      title: "১০. যোগাযোগের তথ্য",
      content: (
        <>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            শর্তাবলী বা আপনার অর্ডার সংক্রান্ত যেকোনো তথ্যের জন্য আমাদের সাথে যোগাযোগ করুন:
          </p>
          <div className="bg-muted/30 rounded-2xl p-6 md:p-8 space-y-6 md:space-y-0 md:space-x-8 md:flex md:items-start border border-border shadow-sm">
            <div className="flex-1">
              <div className="mb-6">
                <span className="text-xs font-semibold text-muted-foreground uppercase tracking-widest text-primary/80">
                  ইমেইল যোগাযোগ
                </span>
                <p className="text-foreground font-medium text-lg mt-1">
                  <a
                    href="mailto:prismbazaronline@gmail.com"
                    className="hover:text-primary transition-colors"
                  >
                    prismbazaronline@gmail.com
                  </a>
                </p>
              </div>
              <div>
                <span className="text-xs font-semibold text-muted-foreground uppercase tracking-widest text-primary/80">
                  ফোন / হোয়াটসঅ্যাপ
                </span>
                <p className="text-foreground font-medium text-lg mt-1">
                  <a
                    href="tel:+8801712714334"
                    className="hover:text-primary transition-colors"
                  >
                    +88 01712-714334
                  </a>
                </p>
              </div>
            </div>
            <div className="hidden md:block w-px h-32 bg-border"></div>
            <div className="flex-1 pt-6 md:pt-0 border-t md:border-t-0 border-border">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-widest text-primary/80 block mb-2">
                অফিস ঠিকানা
              </span>
              <p className="text-foreground leading-relaxed text-base font-medium">
                আলমপুর চৌরাস্তা, কাজীপুর, সিরাজগঞ্জ,
                <br />
                রাজশাহী বিভাগ, বাংলাদেশ
              </p>
            </div>
          </div>
        </>
      ),
    },
    {
      id: "changes",
      icon: <FileText className="w-6 h-6 text-primary" />,
      title: "১১. শর্তাবলী পরিবর্তন",
      content: (
        <div className="bg-primary/5 border border-primary/20 rounded-xl p-4 shadow-sm text-foreground/80 leading-relaxed text-sm md:text-base space-y-2">
          <p>
            প্রিজম বাজার প্রয়োজন অনুযায়ী যেকোনো সময় এই শর্তাবলী সংশোধন বা পরিমার্জন করার অধিকার রাখে। ওয়েবসাইটে প্রকাশের সাথে সাথেই পরিবর্তিত শর্তাবলী কার্যকর হবে।
          </p>
          <p className="font-medium text-foreground">
            পরিবর্তনের পর ওয়েবসাইট ব্যবহার অব্যাহত রাখার অর্থ হলো আপনি হালনাগাদকৃত শর্তাবলী মেনে নিচ্ছেন।
          </p>
        </div>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative bg-muted/20 py-16 md:py-24 overflow-hidden border-b border-border">
        <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-60 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 w-72 h-72 bg-primary/10 rounded-full blur-3xl opacity-60 pointer-events-none"></div>

        <div className="container mx-auto max-w-4xl px-4 relative z-10 text-center">
          <div className="inline-flex items-center justify-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6 border border-primary/20 shadow-sm">
            <FileText className="w-4 h-4" />
            <span>প্রিজম বাজার (Prism Bazar)</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground mb-6 tracking-tight text-balance">
            শর্তাবলী (Terms & Condition)
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            আমাদের সেবা গ্রহণ এবং অর্গানিক পণ্য বা ডিজিটাল শিক্ষা সামগ্রী ক্রয়ের পূর্বে অনুগ্রহ করে নিচের শর্তাবলী ভালোভাবে পড়ে নিন।
          </p>
          <p className="mt-8 text-sm font-medium text-muted-foreground flex items-center justify-center gap-2">
            সর্বশেষ আপডেট: <span className="text-foreground bg-muted px-2 py-1 rounded-md">{lastUpdated}</span>
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="container mx-auto max-w-4xl px-4 py-16 md:py-24">
        <div className="bg-card border border-border shadow-sm rounded-3xl p-6 md:p-10 lg:p-14 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-bl-[100px] pointer-events-none"></div>

          <div className="space-y-16 relative z-10">
            {sections.map((section, index) => (
              <div
                key={section.id}
                id={section.id}
                className="scroll-mt-32 relative"
              >
                <div className="flex flex-col md:flex-row items-start gap-4 md:gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 shadow-inner flex items-center justify-center flex-shrink-0 mt-1">
                    {section.icon}
                  </div>

                  <div className="flex-1">
                    <h2 className="text-2xl font-bold text-foreground tracking-tight mb-5 flex items-center justify-between">
                      {section.title}
                    </h2>
                    <div className="prose prose-gray dark:prose-invert max-w-none">
                      {section.content}
                    </div>
                  </div>
                </div>

                {index < sections.length - 1 && (
                  <div className="w-full h-px bg-border mt-12 md:max-w-[calc(100%-4.5rem)] md:ml-[5rem]" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default TermsOfServicePage;
