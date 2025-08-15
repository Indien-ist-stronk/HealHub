import React, { useEffect, useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import {
  Stethoscope, Pill, ShieldCheck, PackageSearch, Activity,
  MapPin, Star, PhoneCall, Video, MessageSquare, HeartPulse,
  CheckCircle2, AlarmClock, Radar, Settings, Search, Download,
} from "lucide-react";

/**
 * HEALHUB – PWA (Option 1)
 * Mobile‑first interface + installable Progressive Web App hooks.
 *
 * 👉 To make this a PWA in your build:
 * 1) Add a manifest (see MANIFEST JSON below) and link it in index.html
 *    <link rel="manifest" href="/manifest.json" />
 *    <meta name="theme-color" content="#0ea5e9" />
 * 2) Register a Service Worker (see SERVICE WORKER below)
 * 3) Ensure icons are present per manifest
 */

// --- Mock Data (same as before, trimmed for mobile) ---
const hospitals = [
  { name: "Aster Apex Hospital", distance: "2.1 km", rating: 4.6, slots: "5 online", speciality: "Ortho, Cardio" },
  { name: "Fortis City Care", distance: "4.3 km", rating: 4.4, slots: "3 online", speciality: "General, Neuro" },
  { name: "Global Multi‑Speciality", distance: "6.0 km", rating: 4.7, slots: "8 online", speciality: "General, ICU" },
];

const pharmacies = [
  { name: "MediQuick Pharmacy", eta: "20–30 min", stock: "82% in stock" },
  { name: "HealthKart Rx", eta: "30–45 min", stock: "70% in stock" },
  { name: "CityCare Meds", eta: "45–60 min", stock: "90% in stock" },
];

const caregivers = [
  { name: "Sujatha R.", exp: "7 yrs ICU", skills: ["Post‑op", "Elderly Care", "Vitals"], rating: 4.8, verified: true },
  { name: "Arun P.", exp: "4 yrs Rehab", skills: ["Physio Assist", "Wound Care"], rating: 4.5, verified: true },
  { name: "Meera K.", exp: "10 yrs NICU", skills: ["Newborn", "Lactation"], rating: 4.9, verified: true },
];

const equipment = [
  { name: "5‑function Hospital Bed", price: "₹1,999/mo", vendor: "CareEquip", availability: "In stock" },
  { name: "Suction Apparatus", price: "₹799/mo", vendor: "MediSupply", availability: "In stock" },
  { name: "BiPAP Machine", price: "₹3,499/mo", vendor: "RespiraPro", availability: "Backorder 2d" },
];

export default function HealHubPWA() {
  // PWA install prompt state
  const [deferredPrompt, setDeferredPrompt] = useState(null as any);
  const [installed, setInstalled] = useState(false);
  const [aiOn, setAiOn] = useState(true);

  useEffect(() => {
    const beforeInstall = (e: any) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    const onInstalled = () => setInstalled(true);
    window.addEventListener("beforeinstallprompt", beforeInstall);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", beforeInstall);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === "accepted") setDeferredPrompt(null);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 max-w-md mx-auto shadow-sm rounded-none sm:rounded-xl overflow-hidden">
      {/* Mobile Top Bar */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200">
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <HeartPulse className="w-5 h-5 text-sky-600" />
            <h1 className="text-lg font-semibold">HealHub</h1>
            <Badge variant="secondary" className="ml-1">PWA</Badge>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              <Switch id="ai" checked={aiOn} onCheckedChange={setAiOn} />
              <Label htmlFor="ai" className="text-xs">AI</Label>
            </div>
            {!installed && (
              <Button size="sm" variant="outline" onClick={handleInstall} disabled={!deferredPrompt}>
                <Download className="w-4 h-4 mr-1"/> Install
              </Button>
            )}
          </div>
        </div>
        <div className="px-4 pb-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400"/>
            <Input placeholder="Search care: hospitals, meds, caregivers…" className="pl-9 rounded-xl" />
          </div>
        </div>
      </header>

      {/* Tabs – Mobile first */}
      <main className="px-3 py-2">
        <Tabs defaultValue="ai" className="w-full">
          <TabsList className="grid grid-cols-5 rounded-xl">
            <TabsTrigger value="hospitals" className="py-2 text-xs"><Stethoscope className="w-4 h-4 mx-auto mb-1"/>Hosp</TabsTrigger>
            <TabsTrigger value="pharmacy" className="py-2 text-xs"><Pill className="w-4 h-4 mx-auto mb-1"/>Meds</TabsTrigger>
            <TabsTrigger value="care" className="py-2 text-xs"><ShieldCheck className="w-4 h-4 mx-auto mb-1"/>Care</TabsTrigger>
            <TabsTrigger value="equipment" className="py-2 text-xs"><PackageSearch className="w-4 h-4 mx-auto mb-1"/>Equip</TabsTrigger>
            <TabsTrigger value="ai" className="py-2 text-xs"><Activity className="w-4 h-4 mx-auto mb-1"/>AI</TabsTrigger>
          </TabsList>

          {/* AI First Screen (default) */}
          <TabsContent value="ai" className="mt-3">
            <Card className="border-sky-200">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-sky-700">
                  <Activity className="w-5 h-5"/> Live AI Supervision
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: "HR", value: 78, unit: "bpm", bar: 60 },
                    { label: "SpO₂", value: 97, unit: "%", bar: 90 },
                    { label: "RR", value: 16, unit: "/m", bar: 50 },
                  ].map((m, i) => (
                    <div key={i} className="p-3 rounded-xl border">
                      <div className="text-[11px] text-slate-500">{m.label}</div>
                      <div className="text-xl font-semibold">{m.value}<span className="text-xs ml-1">{m.unit}</span></div>
                      <Progress value={m.bar} className="mt-2" />
                    </div>
                  ))}
                </div>
                <div className="mt-3 p-3 rounded-xl border bg-sky-50">
                  <p className="text-sm">AI Status: All vitals stable. Next medication at <b>9:00 PM</b>. Physio at <b>7:30 PM</b>.</p>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <Button variant="outline" className="h-12"><MessageSquare className="w-4 h-4 mr-2"/>AI Nurse</Button>
                  <Button variant="outline" className="h-12"><Video className="w-4 h-4 mr-2"/>Doctor Video</Button>
                  <Button className="h-12"><Pill className="w-4 h-4 mr-2"/>Order Meds</Button>
                  <Button className="h-12" variant="secondary"><AlarmClock className="w-4 h-4 mr-2"/>Set Reminders</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Hospitals */}
          <TabsContent value="hospitals" className="mt-3">
            <div className="space-y-2">
              {hospitals.map((h, i) => (
                <Card key={i} className="hover:shadow-sm">
                  <CardHeader className="pb-1">
                    <CardTitle className="text-base flex items-center justify-between">
                      <span>{h.name}</span>
                      <Badge variant="secondary">{h.rating}★</Badge>
                    </CardTitle>
                    <div className="text-xs text-slate-500 flex items-center gap-2"><MapPin className="w-3 h-3"/>{h.distance} • {h.speciality}</div>
                  </CardHeader>
                  <CardContent className="flex items-center justify-between">
                    <Badge>{h.slots}</Badge>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline"><PhoneCall className="w-4 h-4 mr-1"/>Call</Button>
                      <Button size="sm"><Video className="w-4 h-4 mr-1"/>Video</Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Pharmacy */}
          <TabsContent value="pharmacy" className="mt-3">
            <div className="space-y-2">
              {pharmacies.map((p, i) => (
                <Card key={i} className="hover:shadow-sm">
                  <CardHeader className="pb-1">
                    <CardTitle className="text-base flex items-center justify-between">
                      <span>{p.name}</span>
                      <Badge variant="secondary">ETA {p.eta}</Badge>
                    </CardTitle>
                    <div className="text-xs text-slate-500">{p.stock}</div>
                  </CardHeader>
                  <CardContent className="flex items-center gap-2">
                    <Input placeholder="Enter Rx / item code" className="rounded-lg"/>
                    <Button>Order</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Caregivers */}
          <TabsContent value="care" className="mt-3">
            <div className="space-y-2">
              {caregivers.map((c, i) => (
                <Card key={i} className="hover:shadow-sm">
                  <CardHeader className="pb-1 flex flex-row items-center gap-3">
                    <Avatar>
                      <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(c.name)}`} />
                      <AvatarFallback>{c.name.split(" ").map(s=>s[0]).join("")}</AvatarFallback>
                    </Avatar>
                    <div className="w-full">
                      <CardTitle className="text-base flex items-center justify-between">
                        <span>{c.name}</span>
                        <div className="flex items-center gap-1 text-amber-500 text-sm"><Star className="w-4 h-4"/>{c.rating}</div>
                      </CardTitle>
                      <div className="text-xs text-slate-500">{c.exp}</div>
                    </div>
                  </CardHeader>
                  <CardContent className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-1">
                      {c.skills.map((s, idx) => (
                        <Badge key={idx} variant="outline" className="text-[11px]">{s}</Badge>
                      ))}
                      {c.verified && (
                        <Badge className="bg-emerald-600 text-white hover:bg-emerald-600 text-[11px]"><CheckCircle2 className="w-3 h-3 mr-1"/>Verified</Badge>
                      )}
                    </div>
                    <Button size="sm">Book</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Equipment */}
          <TabsContent value="equipment" className="mt-3">
            <div className="space-y-2">
              {equipment.map((e, i) => (
                <Card key={i} className="hover:shadow-sm">
                  <CardHeader className="pb-1">
                    <CardTitle className="text-base flex items-center justify-between">
                      <span>{e.name}</span>
                      <Badge>{e.availability}</Badge>
                    </CardTitle>
                    <div className="text-xs text-slate-500">Vendor: {e.vendor}</div>
                  </CardHeader>
                  <CardContent className="flex items-center justify-between">
                    <div className="text-lg font-semibold">{e.price}</div>
                    <Button variant="secondary" size="sm">Add</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </main>

      {/* Bottom Action Bar (mobile) */}
      <nav className="sticky bottom-0 z-40 border-t border-slate-200 bg-white">
        <div className="px-3 py-2 grid grid-cols-4 gap-2">
          <Button variant="outline" className="h-11"><AlarmClock className="w-4 h-4 mr-2"/>Follow‑up</Button>
          <Button variant="outline" className="h-11"><PhoneCall className="w-4 h-4 mr-2"/>Call Hosp</Button>
          <Button variant="outline" className="h-11"><Pill className="w-4 h-4 mr-2"/>Refill</Button>
          <Button className="h-11"><Radar className="w-4 h-4 mr-2"/>SOS</Button>
        </div>
      </nav>

      {/**
       * =====================
       * MANIFEST JSON (save as /public/manifest.json)
       * =====================
       * {
       *   "name": "HealHub",
       *   "short_name": "HealHub",
       *   "start_url": "/",
       *   "display": "standalone",
       *   "background_color": "#ffffff",
       *   "theme_color": "#0ea5e9",
       *   "icons": [
       *     { "src": "/icons/icon-192.png", "sizes": "192x192", "type": "image/png" },
       *     { "src": "/icons/icon-512.png", "sizes": "512x512", "type": "image/png" }
       *   ]
       * }
       *
       * =====================
       * SERVICE WORKER (register & basic offline) – /public/sw.js
       * =====================
       * self.addEventListener('install', e => {
       *   e.waitUntil(caches.open('healhub-v1').then(cache => cache.addAll(['/','/index.html','/manifest.json'])));
       * });
       * self.addEventListener('fetch', e => {
       *   e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
       * });
       * // Register in your app entry:
       * // if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js');
       */}
    </div>
  );
}
