"use client"

import * as React from "react"
import { Save } from "lucide-react"

import { Button } from "@/components/ui/button"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

// Mock data
const PRODUCTS = [
    "SIM Tata Ruang",
    "SI Tata",
    "WebGIS",
    "Mobile Apps"
]

const REGION_DATA: Record<string, string[]> = {
    "Papua": [
        "Kota Jayapura", "Kab. Jayapura", "Keerom", "Sarmi", "Mamberamo Raya",
        "Waropen", "Kepulauan Yapen", "Biak Numfor", "Supiori"
    ],
    "Papua Barat": [
        "Manokwari", "Manokwari Selatan", "Pegunungan Arfak", "Teluk Bintuni",
        "Teluk Wondama", "Fakfak", "Kaimana"
    ],
    "Papua Barat Daya": [
        "Kota Sorong", "Kab. Sorong", "Sorong Selatan", "Maybrat", "Tambrauw",
        "Raja Ampat"
    ],
    "Papua Selatan": [
        "Merauke", "Boven Digoel", "Mappi", "Asmat"
    ],
    "Papua Tengah": [
        "Nabire", "Puncak Jaya", "Paniai", "Mimika", "Puncak", "Dogiyai",
        "Intan Jaya", "Deiyai"
    ],
    "Papua Pegunungan": [
        "Jayawijaya", "Pegunungan Bintang", "Yahukimo", "Tolikara",
        "Mamberamo Tengah", "Yalimo", "Lanny Jaya", "Nduga"
    ]
}

const PROVINCES = Object.keys(REGION_DATA)

const getLogoUrl = (text: string) => {
    return `https://placehold.co/400x400?text=${encodeURIComponent(text)}`
}

export default function ClientForm() {
    const [areaType, setAreaType] = React.useState<"province" | "municipality">("province")
    const [selectedProvince, setSelectedProvince] = React.useState("")
    const [selectedRegency, setSelectedRegency] = React.useState("")

    const handleProvinceChange = (province: string) => {
        setSelectedProvince(province)
        setSelectedRegency("") // Reset regency when province changes
    }

    return (
        <div className="w-full h-full p-4 bg-white">
            <h2 className="text-xl font-bold mb-8">Client</h2>

            <div className="space-y-8">
                <div className="grid lg:grid-cols-2 gap-12">
                    {/* Left Column - Form Fields */}
                    <div className="space-y-6">

                        {/* Basic Info Section */}
                        <div className="space-y-4">
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="name" className="col-span-1 text-base font-medium">
                                    Name:
                                </Label>
                                <div className="col-span-3">
                                    <Input id="name" className="h-9" placeholder="Enter client name" />
                                </div>
                            </div>

                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="product" className="col-span-1 text-base font-medium">
                                    Product:
                                </Label>
                                <div className="col-span-3 relative">
                                    <select
                                        id="product"
                                        defaultValue=""
                                        className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 appearance-none bg-white"
                                    >
                                        <option value="" disabled>Select a product</option>
                                        {PRODUCTS.map(p => (
                                            <option key={p} value={p}>{p}</option>
                                        ))}
                                    </select>
                                    <div className="absolute right-3 top-2.5 pointer-events-none opacity-50">
                                        <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="label" className="col-span-1 text-base font-medium">
                                    Product Label:
                                </Label>
                                <div className="col-span-3">
                                    <Input id="label" className="h-9" placeholder="Enter product label" />
                                </div>
                            </div>
                        </div>

                        {/* Area of Interest Section */}
                        <div className="space-y-4 pt-4">
                            <h3 className="font-semibold text-lg">Area of Interest</h3>

                            <div className="space-y-6 pl-2">
                                {/* Province Option */}
                                <div className="space-y-3">
                                    <div className="flex items-center space-x-2">
                                        <input
                                            type="radio"
                                            id="opt-province"
                                            name="areaType"
                                            value="province"
                                            checked={areaType === "province"}
                                            onChange={() => setAreaType("province")}
                                            className="accent-primary h-4 w-4"
                                        />
                                        <Label htmlFor="opt-province" className="font-medium cursor-pointer">Province</Label>
                                    </div>

                                    {areaType === "province" && (
                                        <div className="ml-6 space-y-2">
                                            <div className="relative">
                                                <select
                                                    className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring bg-white"
                                                    value={selectedProvince}
                                                    onChange={(e) => handleProvinceChange(e.target.value)}
                                                >
                                                    <option value="" disabled>Drop-down Provinsi</option>
                                                    {PROVINCES.map(p => (
                                                        <option key={p} value={p}>{p}</option>
                                                    ))}
                                                </select>
                                                <div className="absolute right-3 top-2.5 pointer-events-none opacity-50">
                                                    <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                    </svg>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* Municipality Option */}
                                <div className="space-y-3">
                                    <div className="flex items-center space-x-2">
                                        <input
                                            type="radio"
                                            id="opt-municipality"
                                            name="areaType"
                                            value="municipality"
                                            checked={areaType === "municipality"}
                                            onChange={() => setAreaType("municipality")}
                                            className="accent-primary h-4 w-4"
                                        />
                                        <Label htmlFor="opt-municipality" className="font-medium cursor-pointer">Municipality / Sub-Region</Label>
                                    </div>

                                    {areaType === "municipality" && (
                                        <div className="ml-6 space-y-3">
                                            {/* Province Select for Municipality */}
                                            <div className="relative">
                                                <select
                                                    className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring bg-white"
                                                    value={selectedProvince}
                                                    onChange={(e) => handleProvinceChange(e.target.value)}
                                                >
                                                    <option value="" disabled>Drop-down Provinsi</option>
                                                    {PROVINCES.map(p => (
                                                        <option key={p} value={p}>{p}</option>
                                                    ))}
                                                </select>
                                                <div className="absolute right-3 top-2.5 pointer-events-none opacity-50">
                                                    <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                    </svg>
                                                </div>
                                            </div>

                                            {/* Regency Select */}
                                            <div className="relative">
                                                <select
                                                    className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring bg-white"
                                                    value={selectedRegency}
                                                    onChange={(e) => setSelectedRegency(e.target.value)}
                                                    disabled={!selectedProvince}
                                                >
                                                    <option value="" disabled>Drop-down Kabupaten / Kota</option>
                                                    {selectedProvince && REGION_DATA[selectedProvince]?.map(r => (
                                                        <option key={r} value={r}>{r}</option>
                                                    ))}
                                                </select>
                                                <div className="absolute right-3 top-2.5 pointer-events-none opacity-50">
                                                    <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                    </svg>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Logo Placeholder */}
                    <div className="flex flex-col gap-4 pt-10">
                        <div className="flex items-start gap-4">
                            <div className="w-32 h-32 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center bg-gray-50 flex-shrink-0 overflow-hidden relative">
                                {areaType === 'province' && selectedProvince ? (
                                    <img
                                        src={getLogoUrl(selectedProvince)}
                                        alt={`${selectedProvince} Logo`}
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <span className="text-gray-400 text-xs text-center px-2">Logo Placeholder</span>
                                )}
                            </div>
                            <div className="pt-2">
                                <p className="text-sm font-medium italic text-gray-600 font-handwriting">Logo Daerah yang dipilih</p>
                            </div>
                        </div>

                        {/* Additional placeholders based on the wireframe boxes if needed */}
                        <div className="flex gap-4">
                            <div className="w-32 h-24 border-2 border-dashed border-gray-300 rounded-lg bg-gray-50 overflow-hidden relative">
                                {areaType === 'municipality' && selectedProvince && (
                                    <img
                                        src={getLogoUrl(selectedProvince)}
                                        alt={`${selectedProvince} Logo`}
                                        className="w-full h-full object-cover"
                                    />
                                )}
                            </div>
                            <div className="w-32 h-24 border-2 border-dashed border-gray-300 rounded-lg bg-gray-50 overflow-hidden relative">
                                {areaType === 'municipality' && selectedRegency && (
                                    <img
                                        src={getLogoUrl(selectedRegency)}
                                        alt={`${selectedRegency} Logo`}
                                        className="w-full h-full object-cover"
                                    />
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex justify-end pt-6">
                    <Button size="lg" className="w-full sm:w-auto px-12 border-2 border-primary" variant="outline">
                        Save / Submit
                    </Button>
                </div>
            </div>
        </div>
    )
}
