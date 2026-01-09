"use client"

import * as React from "react"
import { Save } from "lucide-react"
import { Checkbox } from "./ui/checkbox"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

// Mock data
const Category = [
    "Software as a Service (SaaS)",
    "API Access"
]


export default function ProductForm() {
    // Feature selection state (controlled checkboxes)
    const [selectedFeatures, setSelectedFeatures] = React.useState<Record<string, boolean>>({
        OSM: true,
        Google: false,
        "Vector Basemap": true,
        VectorThematic: true,
        VectorPlan: false,
        PDFMapPrinting: false,
    })

    const googleSubFeatures = ["Google Satellite", "Google Hybrid", "Google Terrain", "Google Streets"]

    const handleToggleFeature = (id: string, value: boolean) => {
        setSelectedFeatures(prev => ({ ...prev, [id]: value }))
    }


    return (
        <div className="w-full h-full p-4 bg-white">
            <h2 className="text-xl font-bold mb-8">Create New Product</h2>

            <div className="space-y-8">
                <div className="grid lg:grid-cols-2 gap-10">
                    {/* Left Column - Form Fields */}
                    <div className="space-y-6">

                        {/* Basic Info Section */}
                        <div className="space-y-4">
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="category" className="col-span-1 text-base font-medium">
                                    Category  :
                                </Label>
                                <div className="col-span-3 relative">
                                    <select
                                        id="category"
                                        className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 appearance-none bg-white"
                                    >
                                        <option value="" disabled selected>Select a category</option>
                                        {Category.map(p => (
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
                                <Label htmlFor="name" className="col-span-1 text-base font-medium">
                                    Name :
                                </Label>
                                <div className="col-span-3">
                                    <Input id="name" className="h-9" placeholder="Enter product name" />
                                </div>
                            </div>


                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="grade" className="col-span-1 text-base font-medium">
                                    Grade :
                                </Label>
                                <div className="col-span-3">
                                    <Input id="grade" className="h-9" placeholder="Enter grade product" />
                                </div>
                            </div>

                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="version" className="col-span-1 text-base font-medium">
                                    Version :
                                </Label>
                                <div className="col-span-3">
                                    <Input id="version" className="h-9" placeholder="Enter version product" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Features */}
                    <div className="flex flex-col gap-4">
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="features" className="col-span-1 text-base font-medium self-start">
                                   Features :
                            </Label>
                            <div className="col-span-3 grid grid-cols-2 gap-4">
                                    <div className="flex flex-col gap-3">
                                        <div className="flex items-center gap-3">
                                                <Checkbox id="OSM" checked={selectedFeatures["OSM"]} onCheckedChange={(c) => handleToggleFeature("OSM", Boolean (c))} />
                                                <Label htmlFor="OSM">OSM Basemap</Label>
                                        </div>

                                        <div className="flex items-center gap-3">
                                                <Checkbox id="Google" checked={selectedFeatures["Google"]} onCheckedChange={(c) => handleToggleFeature("Google", Boolean(c))} />
                                                <Label htmlFor="Google">Google Basemap</Label>
                                        </div>

                                        {selectedFeatures["Google"] && (
                                            <div className="ml-6 flex flex-col gap-3">
                                                {googleSubFeatures.map((g) => (
                                                    <div key={g} className="flex items-center gap-3">
                                                        <Checkbox id={g} checked={!!selectedFeatures[g]} onCheckedChange={(c) => handleToggleFeature(g, Boolean(c))} />
                                                        <Label htmlFor={g}>{g}</Label>
                                                    </div>
                                                ))}
                                            </div>
                                        )}

                                        <div className="flex items-center gap-3">
                                                <Checkbox id="Vector Basemap" checked={selectedFeatures["Vector Basemap"]} onCheckedChange={(c) => handleToggleFeature("Vector Basemap", Boolean (c))} />
                                                <Label htmlFor="Vector Basemap">Vector Basemap</Label>
                                        </div>
                                        <div className="flex items-center gap-3">
                                                <Checkbox id="VectorThematic" checked={selectedFeatures["VectorThematic"]} onCheckedChange={(c) => handleToggleFeature("VectorThematic", Boolean(c))} />
                                                <Label htmlFor="VectorThematic">Vector Thematic</Label>
                                        </div>
                                        <div className="flex items-center gap-3">
                                                <Checkbox id="VectorPlan" />
                                                <Label htmlFor="VectorPlan">Vector Plan</Label>
                                        </div>

                                        <div className="flex items-center gap-3">
                                                <Checkbox id="PDFMapPrinting" />
                                                <Label htmlFor="PDFMapPrinting">PDF Map Printing</Label>
                                        </div>
                                    </div>
                                    <div className="flex flex-col gap-3">
                                        <div className="flex items-center gap-3">
                                                <Checkbox id="Public Mobile App" />
                                                <Label htmlFor="Public Mobile App">Public Mobile App</Label>
                                        </div>
                                        <div className="flex items-center gap-3">
                                                <Checkbox id="Surveyor Mobile App" />
                                                <Label htmlFor="Surveyor Mobile App">Surveyor Mobile App</Label>
                                        </div>
                                        <div className="flex items-center gap-3">
                                                <Checkbox id="API Documentation" />
                                                <Label htmlFor="API Documentation">API Documentation</Label>
                                        </div>
                                    </div>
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
