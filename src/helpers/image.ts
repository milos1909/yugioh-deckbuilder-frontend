const imageBase = `${(import.meta.env.VITE_API_URL || 'http://localhost:8080').replace(/\/$/, '')}/images`

export function getSetImage(setCode: string) {
    return `${imageBase}/sets/${encodeURIComponent(setCode)}.jpg`
}

export function getCardImage(id: number) {
    return `${imageBase}/cards/${id}.jpg`
}

export function getCroppedCardImage(id: number) {
    return `${imageBase}/cards_cropped/${id}.jpg`
}

export function setFallbackImage(event: Event) {
    const img = event.target as HTMLImageElement

    if (img.getAttribute('src') !== '/back_high.jpg') img.src = '/back_high.jpg'
}


