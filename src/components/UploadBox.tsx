"use client"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { UploadCloud, X, FileText, Image as ImageIcon } from "lucide-react"

export function UploadBox({ onFilesSelected }: { onFilesSelected: (files: File[]) => void }) {
  const [dragActive, setDragActive] = useState(false)
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const inputRef = useRef<HTMLInputElement>(null)

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(Array.from(e.dataTransfer.files))
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault()
    if (e.target.files && e.target.files[0]) {
      handleFiles(Array.from(e.target.files))
    }
  }

  const handleFiles = (files: File[]) => {
    const validFiles = files.filter(f => f.type.startsWith('image/'))
    setSelectedFiles(prev => [...prev, ...validFiles])
    onFilesSelected([...selectedFiles, ...validFiles])
  }

  const removeFile = (index: number) => {
    const newFiles = [...selectedFiles]
    newFiles.splice(index, 1)
    setSelectedFiles(newFiles)
    onFilesSelected(newFiles)
  }

  return (
    <div className="w-full">
      <Card
        className={`border border-dashed bg-[#1c1b18] transition-colors rounded-lg overflow-hidden ${
          dragActive ? "border-[#ececec] bg-[#2d2c2a]" : "border-[#454441] hover:border-[#6e6d6c]"
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <CardContent className="flex flex-col items-center justify-center p-4 text-center space-y-3 min-h-[140px]">
          <div className="rounded border border-[#454441] bg-[#242321] p-2">
            <UploadCloud className="h-4 w-4 text-[#a09f9d]" />
          </div>
          <div className="space-y-1 text-xs">
            <h3 className="font-medium text-[#ececec]">Drag & Drop</h3>
            <p className="text-[#6e6d6c]">Screenshots up to 10MB</p>
          </div>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => inputRef.current?.click()} 
            className="mt-1 h-8 text-xs border border-[#454441] bg-[#343331] hover:bg-[#3d3c3a] text-[#d4d4d4] rounded-md transition-colors"
          >
            Browse Files
          </Button>
          <input
            ref={inputRef}
            type="file"
            multiple
            accept="image/*"
            style={{ display: "none" }}
            onChange={handleChange}
          />
        </CardContent>
      </Card>

      {selectedFiles.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
          {selectedFiles.map((file, idx) => (
            <div key={idx} className="relative group rounded-md overflow-hidden border border-[#2d2c2a] bg-[#1c1b18] aspect-square">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={URL.createObjectURL(file)}
                alt={`preview ${idx}`}
                className="object-cover w-full h-full opacity-80 group-hover:opacity-100 transition-opacity"
              />
              <button
                type="button"
                onClick={() => removeFile(idx)}
                className="absolute top-1 right-1 bg-[#1c1b18] border border-[#454441] text-[#d4d4d4] rounded-md p-1 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}