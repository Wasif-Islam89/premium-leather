import { useState, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Check, CheckCircle2, ImagePlus } from 'lucide-react';

const COLLECTIONS = [
  { id: 'men', label: "Men's Jacket" },
  { id: 'women', label: "Women's Jacket" },
];

const JACKET_STYLES = [
  { name: 'Biker', subtitle: 'Asymmetrical zip & lapel' },
  { name: 'Bomber', subtitle: 'Ribbed cuff & hem' },
  { name: 'Cafe Racer', subtitle: 'Minimal snap collar' },
  { name: 'Aviator / Flight', subtitle: 'Structured flight cut' },
  { name: 'Varsity', subtitle: 'Tailored snap front' },
  { name: 'Custom Design', subtitle: 'Bespoke silhouette' },
];

const LEATHER_PREFERENCES = [
  { name: 'Genuine Leather', subtitle: 'Smooth natural grain' },
  { name: 'Suede Leather', subtitle: 'Soft velvety nap' },
  { name: 'Other Options', subtitle: 'Distressed / pebbled' },
];

const COLOR_SWATCHES = [
  { name: 'Black', hex: '#141414' },
  { name: 'Brown', hex: '#6E3F20' },
  { name: 'Dark Espresso', hex: '#2B1810' },
  { name: 'Tan', hex: '#C8A27A' },
  { name: 'Custom', hex: null },
];

const FIT_OPTIONS = ['REGULAR FIT', 'SLIM FIT', 'RELAXED FIT', 'CUSTOM MEASUREMENTS'];

export default function CustomJackets() {
  const [searchParams] = useSearchParams();
  const initialGender =
    searchParams.get('gender') === 'women' ? "Women's Jacket" : "Men's Jacket";
  const fileInputRef = useRef(null);

  const [form, setForm] = useState({
    collection: initialGender,
    style: 'Biker',
    leather: 'Genuine Leather',
    color: 'Black',
    fit: 'REGULAR FIT',
    unit: 'inches',
    chest: '',
    shoulders: '',
    length: '',
    sleeve: '',
    waist: '',
    otherMeasurements: '',
    details: '',
    specialInstructions: '',
    referenceFileName: '',
  });

  const [submittedDraft, setSubmittedDraft] = useState(null);

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleFileChange(e) {
    const file = e.target.files?.[0];
    if (file) {
      updateField('referenceFileName', file.name);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmittedDraft({
      ...form,
      draftId: `PL-${Math.floor(1000 + Math.random() * 9000)}`,
    });
  }

  const hasCustomMeasurements =
    form.chest || form.shoulders || form.length || form.sleeve || form.waist;

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#F7F5F0] text-[#141414]">
      {/* 1. DARK ATELIER HERO BANNER */}
      <section className="relative min-h-[340px] w-full overflow-hidden bg-[#0D0D0D] text-[#F7F5F0] sm:min-h-[400px]">
        <img
          src="/images/tannery-craft.jpg"
          alt="Bespoke leather workshop"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/95 via-[#0A0A0A]/70 to-[#0A0A0A]/45" />

        <div className="relative mx-auto flex min-h-[340px] max-w-7xl flex-col justify-center px-4 py-14 sm:min-h-[400px] sm:px-6 lg:px-10">
          <div className="max-w-lg">
            <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#E6D7C3]">
              Bespoke Tailoring Studio
            </p>
            <h1 className="mt-2.5 font-serif text-3xl font-normal uppercase leading-[1.08] tracking-wide text-[#F7F5F0] sm:text-5xl">
              Design Your Own
              <br />
              Leather Jacket
            </h1>
            <p className="mt-3.5 max-w-sm text-xs leading-relaxed text-[#C7C1B8] sm:text-sm">
              Create a leather jacket that reflects your personal style, fit, and
              preferences.
            </p>
          </div>
        </div>
      </section>

      {/* 2. CONFIGURATOR + STICKY SUMMARY */}
      <form
        onSubmit={handleSubmit}
        className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-10 lg:py-16"
      >
        {/* LEFT COLUMN: 7 STEPS */}
        <div className="space-y-10 lg:col-span-8">
          {/* STEP 01: Choose Your Collection */}
          <section>
            <p className="text-[9px] font-medium uppercase tracking-[0.22em] text-[#8C857E]">
              Step 01
            </p>
            <h2 className="mt-1 font-serif text-2xl font-normal text-[#141414]">
              Choose Your Collection
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {COLLECTIONS.map((col) => {
                const active = form.collection === col.label;
                return (
                  <button
                    key={col.id}
                    type="button"
                    onClick={() => updateField('collection', col.label)}
                    className={`flex items-center justify-between border px-5 py-4 text-left text-xs font-medium tracking-wide transition-colors ${
                      active
                        ? 'border-[#141414] bg-[#141414] text-[#F7F5F0]'
                        : 'border-black/15 bg-white text-[#141414] hover:border-black/40'
                    }`}
                  >
                    <span>{col.label}</span>
                    <span
                      className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                        active ? 'border-[#E6D7C3] text-[#E6D7C3]' : 'border-black/25'
                      }`}
                    >
                      {active && <Check className="h-2.5 w-2.5" />}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* STEP 02: Choose Jacket Style */}
          <section>
            <p className="text-[9px] font-medium uppercase tracking-[0.22em] text-[#8C857E]">
              Step 02
            </p>
            <h2 className="mt-1 font-serif text-2xl font-normal text-[#141414]">
              Choose Jacket Style
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {JACKET_STYLES.map((st) => {
                const active = form.style === st.name;
                return (
                  <button
                    key={st.name}
                    type="button"
                    onClick={() => updateField('style', st.name)}
                    className={`border px-4 py-3.5 text-left transition-colors ${
                      active
                        ? 'border-[#141414] bg-[#141414] text-[#F7F5F0]'
                        : 'border-black/15 bg-white text-[#141414] hover:border-black/40'
                    }`}
                  >
                    <div className="text-xs font-medium tracking-wide">{st.name}</div>
                    <div
                      className={`mt-1 text-[10px] ${
                        active ? 'text-[#C7C1B8]' : 'text-[#6B655E]'
                      }`}
                    >
                      {st.subtitle}
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* STEP 03: Leather Preferences */}
          <section>
            <p className="text-[9px] font-medium uppercase tracking-[0.22em] text-[#8C857E]">
              Step 03
            </p>
            <h2 className="mt-1 font-serif text-2xl font-normal text-[#141414]">
              Leather Preferences
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {LEATHER_PREFERENCES.map((lp) => {
                const active = form.leather === lp.name;
                return (
                  <button
                    key={lp.name}
                    type="button"
                    onClick={() => updateField('leather', lp.name)}
                    className={`border px-4 py-3.5 text-left transition-colors ${
                      active
                        ? 'border-[#141414] bg-[#141414] text-[#F7F5F0]'
                        : 'border-black/15 bg-white text-[#141414] hover:border-black/40'
                    }`}
                  >
                    <div className="text-xs font-medium tracking-wide">{lp.name}</div>
                    <div
                      className={`mt-1 text-[10px] ${
                        active ? 'text-[#C7C1B8]' : 'text-[#6B655E]'
                      }`}
                    >
                      {lp.subtitle}
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* STEP 04: Select Color */}
          <section>
            <p className="text-[9px] font-medium uppercase tracking-[0.22em] text-[#8C857E]">
              Step 04
            </p>
            <h2 className="mt-1 font-serif text-2xl font-normal text-[#141414]">
              Select Color
            </h2>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
              {COLOR_SWATCHES.map((sw) => {
                const active = form.color === sw.name;
                return (
                  <button
                    key={sw.name}
                    type="button"
                    onClick={() => updateField('color', sw.name)}
                    className={`flex flex-col items-center justify-center gap-2 border py-3.5 text-center transition-colors ${
                      active
                        ? 'border-[#141414] bg-[#141414] text-[#F7F5F0]'
                        : 'border-black/15 bg-white text-[#141414] hover:border-black/40'
                    }`}
                  >
                    {sw.hex ? (
                      <span
                        className="h-5 w-5 rounded-full border border-white/30 shadow-inner"
                        style={{ backgroundColor: sw.hex }}
                      />
                    ) : (
                      <span className="flex h-5 w-5 items-center justify-center rounded-full border border-dashed border-current text-[10px]">
                        +
                      </span>
                    )}
                    <span className="text-[10px] font-medium tracking-wide">
                      {sw.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* STEP 05: Select Fit */}
          <section>
            <p className="text-[9px] font-medium uppercase tracking-[0.22em] text-[#8C857E]">
              Step 05
            </p>
            <h2 className="mt-1 font-serif text-2xl font-normal text-[#141414]">
              Select Fit
            </h2>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {FIT_OPTIONS.map((fit) => {
                const active = form.fit === fit;
                return (
                  <button
                    key={fit}
                    type="button"
                    onClick={() => updateField('fit', fit)}
                    className={`border px-3 py-3 text-center text-[10px] font-medium uppercase tracking-[0.14em] transition-colors ${
                      active
                        ? 'border-[#141414] bg-[#141414] text-[#F7F5F0]'
                        : 'border-black/15 bg-white text-[#141414] hover:border-black/40'
                    }`}
                  >
                    {fit}
                  </button>
                );
              })}
            </div>
          </section>

          {/* STEP 06: Custom Measurements + How to Measure Box */}
          <section>
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-[9px] font-medium uppercase tracking-[0.22em] text-[#8C857E]">
                  Step 06
                </p>
                <h2 className="mt-1 font-serif text-2xl font-normal text-[#141414]">
                  Custom Measurements
                </h2>
              </div>

              <div className="flex items-center gap-1 text-[10px] uppercase tracking-[0.16em] text-[#6B655E]">
                <span>Units in</span>
                {['inches', 'cm'].map((u) => (
                  <button
                    key={u}
                    type="button"
                    onClick={() => updateField('unit', u)}
                    className={`px-2 py-0.5 font-medium ${
                      form.unit === u
                        ? 'bg-[#141414] text-[#F7F5F0]'
                        : 'text-[#141414] underline'
                    }`}
                  >
                    {u}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {[
                { key: 'chest', label: 'Chest', ph: form.unit === 'inches' ? 'e.g. 40 in' : 'e.g. 102 cm' },
                { key: 'shoulders', label: 'Shoulders', ph: form.unit === 'inches' ? 'e.g. 18.5 in' : 'e.g. 47 cm' },
                { key: 'length', label: 'Jacket Length', ph: form.unit === 'inches' ? 'e.g. 25.5 in' : 'e.g. 65 cm' },
                { key: 'sleeve', label: 'Sleeve Length', ph: form.unit === 'inches' ? 'e.g. 25 in' : 'e.g. 63.5 cm' },
                { key: 'waist', label: 'Waist', ph: form.unit === 'inches' ? 'e.g. 34 in' : 'e.g. 86 cm' },
                { key: 'otherMeasurements', label: 'Other Measurements', ph: 'e.g. Bicep 14 in' },
              ].map((m) => (
                <div key={m.key}>
                  <label
                    htmlFor={`m-${m.key}`}
                    className="block text-[9px] font-medium uppercase tracking-[0.18em] text-[#6B655E]"
                  >
                    {m.label}
                  </label>
                  <input
                    id={`m-${m.key}`}
                    type="text"
                    value={form[m.key]}
                    onChange={(e) => updateField(m.key, e.target.value)}
                    placeholder={m.ph}
                    className="mt-1.5 w-full border border-black/15 bg-white px-3.5 py-2.5 text-xs text-[#141414] placeholder-[#A8A29E] focus:border-[#141414] focus:outline-none"
                  />
                </div>
              ))}
            </div>

            {/* Dark Measurement Guide Box */}
            <div className="mt-6 grid grid-cols-1 items-center gap-6 bg-[#141414] p-6 text-[#F7F5F0] sm:grid-cols-12 sm:p-7">
              <div className="flex justify-center sm:col-span-5">
                <svg
                  viewBox="0 0 200 160"
                  className="h-32 w-auto text-[#E6D7C3]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                >
                  <path d="M68 26 L100 36 L132 26 L160 44 L178 106 L154 114 L142 64 L142 138 L58 138 L58 64 L46 114 L22 106 L40 44 Z" />
                  <line x1="100" y1="36" x2="100" y2="138" strokeDasharray="3 3" opacity="0.6" />
                  <line x1="58" y1="74" x2="142" y2="74" strokeDasharray="2 2" />
                  <line x1="40" y1="44" x2="160" y2="44" strokeDasharray="2 2" />
                </svg>
              </div>
              <div className="sm:col-span-7">
                <p className="text-[9px] font-medium uppercase tracking-[0.22em] text-[#E6D7C3]">
                  Measurement Guide
                </p>
                <h3 className="mt-1 font-serif text-xl font-normal text-[#F7F5F0]">
                  How to Measure Your Fit
                </h3>
                <ul className="mt-3 space-y-1.5 text-[11px] leading-relaxed text-[#C7C1B8]">
                  <li>
                    <strong className="text-[#F7F5F0]">Chest:</strong> Measure around the
                    fullest part of your chest under the arms.
                  </li>
                  <li>
                    <strong className="text-[#F7F5F0]">Shoulders:</strong> Measure seam to
                    seam across the top back from shoulder tip to tip.
                  </li>
                  <li>
                    <strong className="text-[#F7F5F0]">Sleeve &amp; Length:</strong>{' '}
                    Measure from shoulder seam to wrist bone, and collar base to hem.
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* STEP 07: Additional Design Preferences */}
          <section>
            <p className="text-[9px] font-medium uppercase tracking-[0.22em] text-[#8C857E]">
              Step 07
            </p>
            <h2 className="mt-1 font-serif text-2xl font-normal text-[#141414]">
              Additional Design Preferences
            </h2>

            <div className="mt-4 space-y-4">
              <div>
                <label
                  htmlFor="design-details"
                  className="block text-[9px] font-medium uppercase tracking-[0.18em] text-[#6B655E]"
                >
                  Hardware, Lining &amp; Details
                </label>
                <textarea
                  id="design-details"
                  rows={3}
                  value={form.details}
                  onChange={(e) => updateField('details', e.target.value)}
                  placeholder="Describe hardware finish (gunmetal, brass, silver), pocket layout, lining preference, or collar details..."
                  className="mt-1.5 w-full border border-black/15 bg-white px-3.5 py-3 text-xs text-[#141414] placeholder-[#A8A29E] focus:border-[#141414] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="special-instructions"
                  className="block text-[9px] font-medium uppercase tracking-[0.18em] text-[#6B655E]"
                >
                  Special Instructions
                </label>
                <input
                  id="special-instructions"
                  type="text"
                  value={form.specialInstructions}
                  onChange={(e) => updateField('specialInstructions', e.target.value)}
                  placeholder="e.g. Interior monogram, cuff zips, or reference notes"
                  className="mt-1.5 w-full border border-black/15 bg-white px-3.5 py-2.5 text-xs text-[#141414] placeholder-[#A8A29E] focus:border-[#141414] focus:outline-none"
                />
              </div>

              <div>
                <span className="block text-[9px] font-medium uppercase tracking-[0.18em] text-[#6B655E]">
                  Upload Reference Image (Optional)
                </span>
                <div className="mt-1.5 flex flex-col items-start justify-between gap-3 border border-dashed border-black/25 bg-[#EFECE6] px-4 py-4 sm:flex-row sm:items-center">
                  <div className="flex items-center gap-3">
                    <ImagePlus className="h-4 w-4 shrink-0 text-[#6B655E]" />
                    <span className="text-[11px] text-[#4A433C]">
                      {form.referenceFileName
                        ? `Selected: ${form.referenceFileName}`
                        : 'Select a reference sketch or inspiration photo (Local preview — JPG, PNG)'}
                    </span>
                  </div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="shrink-0 bg-[#141414] px-4 py-2 text-[10px] font-medium uppercase tracking-[0.16em] text-[#F7F5F0] transition-colors hover:bg-[#2C2824]"
                  >
                    Browse File
                  </button>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* RIGHT COLUMN: STICKY FINAL REQUEST SUMMARY */}
        <aside className="lg:col-span-4">
          <div className="sticky top-24 bg-[#141414] p-6 text-[#F7F5F0] shadow-xl sm:p-7">
            <p className="text-[9px] font-medium uppercase tracking-[0.24em] text-[#E6D7C3]">
              Bespoke Specification
            </p>
            <h2 className="mt-1.5 font-serif text-2xl font-normal text-[#F7F5F0]">
              Final Request Summary
            </h2>

            <dl className="mt-5 divide-y divide-white/10 border-t border-white/10 text-xs">
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-[10px] uppercase tracking-[0.16em] text-[#8C857E]">
                  Collection
                </dt>
                <dd className="text-right font-medium">{form.collection}</dd>
              </div>
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-[10px] uppercase tracking-[0.16em] text-[#8C857E]">
                  Style
                </dt>
                <dd className="text-right font-medium">{form.style}</dd>
              </div>
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-[10px] uppercase tracking-[0.16em] text-[#8C857E]">
                  Material
                </dt>
                <dd className="text-right font-medium">{form.leather}</dd>
              </div>
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-[10px] uppercase tracking-[0.16em] text-[#8C857E]">
                  Color
                </dt>
                <dd className="text-right font-medium">{form.color}</dd>
              </div>
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-[10px] uppercase tracking-[0.16em] text-[#8C857E]">
                  Fit
                </dt>
                <dd className="text-right font-medium">{form.fit}</dd>
              </div>
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-[10px] uppercase tracking-[0.16em] text-[#8C857E]">
                  Measurements
                </dt>
                <dd className="text-right font-medium text-[#E6D7C3]">
                  {hasCustomMeasurements
                    ? `Custom (${form.unit})`
                    : 'Standard Sizing'}
                </dd>
              </div>
            </dl>

            <div className="mt-5 overflow-hidden bg-[#1D1D1D]">
              <img
                src="/images/craft-macro.jpg"
                alt="Full-grain leather craftsmanship detail"
                className="h-28 w-full object-cover"
              />
            </div>

            <button
              type="submit"
              className="mt-5 w-full bg-[#F7F5F0] py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#0A0A0A] transition-colors hover:bg-[#E6D7C3]"
            >
              Request Custom Jacket
            </button>

            <p className="mt-3 text-center text-[10px] leading-relaxed text-[#8C857E]">
              Frontend preview only — final sizing and hide availability will be
              confirmed once backend submission is connected.
            </p>

            {submittedDraft && (
              <div className="mt-4 border border-[#E6D7C3]/40 bg-[#1D1D1D] p-3.5 text-[11px]">
                <div className="flex items-center gap-2 font-medium text-[#E6D7C3]">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>Draft Saved: {submittedDraft.draftId}</span>
                </div>
                <p className="mt-1 text-[#C7C1B8]">
                  {submittedDraft.collection} · {submittedDraft.style} in{' '}
                  {submittedDraft.color} ({submittedDraft.leather}).
                </p>
              </div>
            )}
          </div>
        </aside>
      </form>
    </div>
  );
}
