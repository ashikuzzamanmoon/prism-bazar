import React from "react";
import type { Metadata } from "next";
import {
  Shield,
  Eye,
  Lock,
  FileText,
  Mail,
  Info,
  Database,
  UserCheck,
  Cookie,
} from "lucide-react";

export const metadata: Metadata = {
  title: "গোপনীয়তা নীতি (Privacy Policy) | প্রিজম বাজার",
  description:
    "প্রিজম বাজার কীভাবে আপনার ব্যক্তিগত তথ্য সংগ্রহ, ব্যবহার ও সুরক্ষিত রাখে তার বিস্তারিত গোপনীয়তা নীতি।",
};

const PrivacyPolicyPage = () => {
  const lastUpdated = "১ ডিসেম্বর, ২০২৬";

  const sections = [
    {
      id: "information-we-collect",
      icon: <Database className="w-6 h-6 text-primary" />,
      title: "১. আমরা কী কী তথ্য সংগ্রহ করি",
      content: (
        <>
          <p className="text-muted-foreground mb-4 leading-relaxed">
            প্রিজম বাজার (Prism Bazar)-এ অ্যাকাউন্ট তৈরি, অর্ডার প্লেস বা আমাদের সাপোর্ট টিমের সাথে যোগাযোগের সময় আপনি যে তথ্যগুলো সরাসরি প্রদান করেন, আমরা কেবল সেগুলোই সংগ্রহ করি:
          </p>
          <ul className="space-y-3 mb-6">
            {[
              "ব্যক্তিগত পরিচয় তথ্য: আপনার নাম, মোবাইল নম্বর (OTP লগইন ও অর্ডার নিশ্চিতকরণের জন্য) এবং ঐচ্ছিক ইমেইল ঠিকানা।",
              "ডেলিভারি তথ্য: ডেলিভারি এলাকা (যেমন: সিরাজগঞ্জ সদর, কাজীপুর বা দেশের অন্যান্য জেলা) এবং পূর্ণাঙ্গ বাসা/এলাকার ঠিকানা।",
              "পেমেন্ট সংক্রান্ত তথ্য: ক্যাশ অন ডেলিভারি কিংবা ম্যানুয়াল বিকাশ/নগদ পেমেন্টের ক্ষেত্রে প্রদত্ত ট্রানজেকশন আইডি (TrxID) — আমরা কখনোই আপনার বিকাশ/নগদ পিন বা কার্ডের গোপন তথ্য সংগ্রহ বা সংরক্ষণ করি না।",
              "অর্ডার ও ডাউনলোড ইতিহাস: আপনার ক্রয়কৃত অর্গানিক পণ্য, বই এবং ডিজিটাল পিডিএফ ফাইলের তালিকা।",
              "কাস্টমার সাপোর্ট যোগাযোগ: ফোন বা হোয়াটসঅ্যাপে করা অনুসন্ধান ও অভিযোগ সংক্রান্ত তথ্য।",
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 text-muted-foreground">
                <div className="mt-2 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </>
      ),
    },
    {
      id: "how-we-use",
      icon: <Eye className="w-6 h-6 text-primary" />,
      title: "২. আপনার তথ্য আমরা কীভাবে ব্যবহার করি",
      content: (
        <>
          <p className="text-muted-foreground mb-4 leading-relaxed">
            সংগৃহীত তথ্য আমরা শুধুমাত্র আপনার অর্ডার ও সেবার মান নিশ্চিত করতে ব্যবহার করি:
          </p>
          <ul className="space-y-3 mb-6">
            {[
              "আপনার মোবাইল নম্বরে লগইন ভেরিফিকেশন OTP পাঠাতে এবং অ্যাকাউন্ট সুরক্ষিত রাখতে।",
              "অর্গানিক খাদ্যপণ্য ও প্রিন্টেড বই সঠিক ঠিকানায় ডেলিভারি করতে এবং অর্ডার স্ট্যাটাস জানাতে।",
              "বিকাশ/নগদ ম্যানুয়াল পেমেন্টের TrxID যাচাই করে ডিজিটাল পিডিএফ ফাইলের ডাউনলোড অ্যাক্সেস সক্রিয় করতে।",
              "কাস্টমার সাপোর্ট প্রদান, রিটার্ন বা রিফান্ড সংক্রান্ত সমস্যা সমাধান করতে।",
              "ওয়েবসাইটের সেবার মান উন্নয়ন এবং প্রযোজ্য আইনি বাধ্যবাধকতা পূরণ করতে।",
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 text-muted-foreground">
                <div className="mt-2 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </>
      ),
    },
    {
      id: "information-sharing",
      icon: <UserCheck className="w-6 h-6 text-primary" />,
      title: "৩. তথ্য শেয়ারিং ও গোপনীয়তা",
      content: (
        <>
          <p className="text-muted-foreground mb-4 leading-relaxed">
            আমরা আপনার ব্যক্তিগত তথ্য কোনো তৃতীয় পক্ষের কাছে বিক্রি, ভাড়া বা বাণিজ্যিকভাবে হস্তান্তর করি না। কেবল নিচের জরুরি সেবার ক্ষেত্রে সীমিত তথ্য ব্যবহার করা হয়:
          </p>
          <ul className="space-y-3 mb-6">
            {[
              "ডেলিভারি পার্টনার বা রাইডার: আপনার পণ্য পৌঁছে দেওয়ার জন্য শুধুমাত্র নাম, ফোন নম্বর ও ডেলিভারি ঠিকানা।",
              "এসএমএস গেটওয়ে (BulkSMSBD): আপনার মোবাইলে লগইন ভেরিফিকেশন OTP পাঠানোর জন্য।",
              "আইনি বাধ্যবাধকতা: দেশের প্রচলিত আইন অনুযায়ী যথাযথ কর্তৃপক্ষের বৈধ নির্দেশনা থাকলে।",
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 text-muted-foreground">
                <div className="mt-2 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>

          <div className="bg-primary/5 border border-primary/20 rounded-2xl p-5 mt-6 flex gap-4 items-start shadow-sm">
            <Info className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
            <div className="text-sm md:text-base text-foreground/80 leading-relaxed">
              <strong className="font-semibold text-foreground/90 block mb-1">
                গুরুত্বপূর্ণ নিশ্চয়তা:
              </strong>
              গ্রাহকের ফোন নম্বর, ঠিকানা ও অর্ডার সংক্রান্ত সকল তথ্য প্রিজম বাজারের নিজস্ব সুরক্ষিত সার্ভারে সংরক্ষিত থাকে এবং অযাচিত মার্কেটিং স্প্যামিংয়ের জন্য ব্যবহৃত হয় না।
            </div>
          </div>
        </>
      ),
    },
    {
      id: "data-security",
      icon: <Lock className="w-6 h-6 text-primary" />,
      title: "৪. তথ্যের নিরাপত্তা",
      content: (
        <p className="text-muted-foreground mb-6 leading-relaxed">
          আমাদের সম্পূর্ণ ওয়েবসাইট HTTPS (SSL) এনক্রিপশন দ্বারা সুরক্ষিত। এ ছাড়া আপনার অ্যাকাউন্টে প্রবেশের জন্য টোকেন-ভিত্তিক (JWT) সিকিউরিটি এবং ডিজিটাল ফাইল ডাউনলোডের ক্ষেত্রে অনুমোদিত অ্যাক্সেস কন্ট্রোল ব্যবহার করা হয়, যাতে আপনার তথ্য ও ক্রয়কৃত ফাইল নিরাপদ থাকে।
        </p>
      ),
    },
    {
      id: "your-rights",
      icon: <Shield className="w-6 h-6 text-primary" />,
      title: "৫. গ্রাহক হিসেবে আপনার অধিকার",
      content: (
        <>
          <p className="text-muted-foreground mb-4 leading-relaxed">
            আপনার ব্যক্তিগত তথ্যের ওপর আপনার পূর্ণ অধিকার রয়েছে:
          </p>
          <ul className="space-y-3 mb-6">
            {[
              "প্রিজম বাজারের প্রোফাইল ও ড্যাশবোর্ড থেকে আপনার তথ্য দেখা ও আপডেট করা।",
              "আপনার অ্যাকাউন্ট বা ব্যক্তিগত তথ্য মুছে ফেলার অনুরোধ করা।",
              "প্রমোশনাল বার্তা গ্রহণ না করতে চাইলে তা বন্ধ করার অনুরোধ করা।",
              "আপনার অর্ডার বা তথ্যের কোনো ত্রুটি সংশোধনের জন্য সাপোর্টে যোগাযোগ করা।",
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 text-muted-foreground">
                <div className="mt-2 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </>
      ),
    },
    {
      id: "cookies",
      icon: <Cookie className="w-6 h-6 text-primary" />,
      title: "৬. কুকিজ ও লোকাল স্টোরেজ",
      content: (
        <p className="text-muted-foreground mb-6 leading-relaxed">
          আপনার শপিং কার্টে থাকা পণ্যগুলো সংরক্ষণ করতে, লগইন সেশন ধরে রাখতে এবং ওয়েবসাইট দ্রুত লোড হওয়ার অভিজ্ঞতা নিশ্চিত করতে আমরা প্রয়োজনীয় কুকিজ ও ব্রাউজার স্টোরেজ ব্যবহার করি।
        </p>
      ),
    },
    {
      id: "contact",
      icon: <Mail className="w-6 h-6 text-primary" />,
      title: "৭. যোগাযোগের তথ্য",
      content: (
        <>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            এই গোপনীয়তা নীতি সম্পর্কে আপনার কোনো প্রশ্ন বা অনুরোধ থাকলে আমাদের সাথে যোগাযোগ করুন:
          </p>
          <div className="bg-muted/30 rounded-2xl p-6 md:p-8 space-y-6 md:space-y-0 md:space-x-8 md:flex md:items-start border border-border shadow-sm">
            <div className="flex-1">
              <div className="mb-6">
                <span className="text-xs font-semibold text-muted-foreground uppercase tracking-widest text-primary/80">
                  ইমেইল সাপোর্ট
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
                  হেল্পলাইন / হোয়াটসঅ্যাপ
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
      title: "৮. নীতিমালার পরিবর্তন",
      content: (
        <p className="text-muted-foreground leading-relaxed">
          প্রিজম বাজার সময়ে সময়ে এই গোপনীয়তা নীতি হালনাগাদ করতে পারে। কোনো পরিবর্তন করা হলে এই পেজে তা প্রকাশ করা হবে এবং সর্বশেষ আপডেটের তারিখ পরিবর্তন করা হবে।
        </p>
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
            <Shield className="w-4 h-4" />
            <span>প্রিজম বাজার (Prism Bazar)</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground mb-6 tracking-tight text-balance">
            গোপনীয়তা নীতি (Privacy Policy)
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            আপনার ব্যক্তিগত তথ্যের গোপনীয়তা ও নিরাপত্তা আমাদের কাছে সর্বোচ্চ অগ্রাধিকার পায়। এই নীতিমালায় আমরা কীভাবে আপনার তথ্য সংরক্ষণ ও ব্যবহার করি তা স্পষ্টভাবে উল্লেখ করা হয়েছে।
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
                    <h2 className="text-2xl font-bold text-foreground tracking-tight mb-4 flex items-center justify-between">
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

export default PrivacyPolicyPage;
