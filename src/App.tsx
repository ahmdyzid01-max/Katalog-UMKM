
import { useState } from 'react';

import type { Merchant } from './types/merchants';

import { initialMerchants } from './Data/Merchant';

import MerchantForm from './Components/merchantForm';
import MerchantList from './Components/merchantList';

function App() {
  const [merchants, setMerchants] =
    useState<Merchant[]>(initialMerchants);

  const handleAddMerchant = (
    newMerchant: Omit<Merchant, 'id'>
  ) => {
    const merchantWithId: Merchant = {
      ...newMerchant,
      id: Date.now(),
    };

    setMerchants((prev) => [
      ...prev,
      merchantWithId,
    ]);
  };

  return (
    <main className="app-container">
      <header className="hero-section">
        <span className="section-label">
          UMKM DIGITAL PLATFORM
        </span>

        <h1>Direktori Mitra UMKM</h1>

        <p>
          Temukan dan daftarkan bisnis UMKM terbaik
          untuk berkembang bersama.
        </p>
      </header>

      <MerchantForm
        onSubmitMerchant={handleAddMerchant}
      />

      <MerchantList merchants={merchants} />

    </main>
  );
}

export default App;
