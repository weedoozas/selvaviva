"use client"

import { useEffect } from "react"
import { analytics } from "@/lib/firebase"

export function FirebaseAnalytics() {
  useEffect(() => {
    // Analytics se inicializa automáticamente en lib/firebase.ts
    // Este componente solo asegura que se monte en el cliente
    if (analytics) {
      console.log("Firebase Analytics initialized")
    }
  }, [])

  return null
}

