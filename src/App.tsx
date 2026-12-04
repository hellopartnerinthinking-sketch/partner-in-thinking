/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { TopicOption } from './data/content';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProgramsSection } from './components/ProgramsSection';
import { ApproachSection } from './components/ApproachSection';
import { CredentialsSection } from './components/CredentialsSection';
import { InsightSection } from './components/InsightSection';
import { ContactSection } from './components/ContactSection';
import { InquiryModal } from './components/InquiryModal';
import { AdminDashboardModal } from './components/AdminDashboardModal';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedTopic, setSelectedTopic] = useState<TopicOption>('직장 내 관계');
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);
  const [adminModalOpen, setAdminModalOpen] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('admin') === '1' || window.location.hash === '#admin') {
      setAdminModalOpen(true);
    }
  }, []);

  const handleOpenInquiry = (topic?: TopicOption) => {
    if (topic) {
      setSelectedTopic(topic);
    }
    setInquiryModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#231F20] flex flex-col">
      <Navbar onOpenInquiry={() => handleOpenInquiry()} />

      <main className="flex-1">
        <HeroSection onOpenInquiry={() => handleOpenInquiry()} />
        <ProgramsSection onSelectTopic={(topic) => handleOpenInquiry(topic)} />
        <ApproachSection />
        <CredentialsSection />
        <InsightSection />
        <ContactSection selectedTopic={selectedTopic} />
      </main>

      <Footer onOpenAdmin={() => setAdminModalOpen(true)} />

      <InquiryModal
        isOpen={inquiryModalOpen}
        onClose={() => setInquiryModalOpen(false)}
        initialTopic={selectedTopic}
      />

      <AdminDashboardModal
        isOpen={adminModalOpen}
        onClose={() => setAdminModalOpen(false)}
      />
    </div>
  );
}
