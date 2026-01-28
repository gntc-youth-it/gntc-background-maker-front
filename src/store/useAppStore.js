import { create } from 'zustand';
import defaults from '../config/defaults.json';

const useAppStore = create((set) => ({
    step: 1,

    // Background
    selectedBackground: null, // { url, type: 'preset' | 'custom' }
    processedBackground: null, // Blob URL of the cropped image

    // Crop
    cropData: {
        crop: { x: 0, y: 0 },
        zoom: 1,
        croppedAreaPixels: null, // The final crop coordinates
        aspect: defaults.cropPresets[0].aspect // Default to first preset
    },

    // Canvas Config
    canvasConfig: {
        verse: {
            ...defaults.initialState.verse,
            x: 5, // %
            y: 55, // %
            fontSize: 11,
            fontFamily: "'Noto Sans KR', sans-serif",
            color: "#ffffff",
            align: "center",
            width: 90, // %
        },
        pledge: {
            ...defaults.initialState.pledge,
            x: 5,
            y: 10,
            fontSize: 25,
            fontFamily: "'Noto Sans KR', sans-serif",
            color: "#ffffff",
            align: "center",
            width: 90,
        },
        logo: {
            ...defaults.initialState.logo,
            x: 40,
            y: 75,
            width: 20, // % relative to width
        }
    },

    selectedElementId: null,

    // Actions
    setStep: (step) => set({ step }),

    setProcessedBackground: (url) => set({ processedBackground: url }),

    selectBackground: (background) => set({
        selectedBackground: background,
        step: 2 // Auto advance to crop
    }),

    updateCrop: (partialCropData) => set((state) => ({
        cropData: { ...state.cropData, ...partialCropData }
    })),

    updateCanvasElement: (elementId, updates) => set((state) => ({
        canvasConfig: {
            ...state.canvasConfig,
            [elementId]: { ...state.canvasConfig[elementId], ...updates }
        }
    })),

    setSelectedElement: (id) => set({ selectedElementId: id }),

    // Reset to initial
    reset: () => set({
        step: 1,
        selectedBackground: null,
        cropData: { ...useAppStore.getState().cropData, croppedAreaPixels: null }
    })
}));

export default useAppStore;
