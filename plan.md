# CipherScan: Secret Message Detection Bot Dashboard

Build a sophisticated, futuristic dashboard for a device-installed bot that detects hidden, secret, and encrypted messages.

## 1. UI/UX Design
- **Theme**: Dark Mode Security/Cyberpunk aesthetic.
- **Color Palette**: Deep Obsidian (#0A0A0A), Cyber Lime (#CCFF00) for accents, and Alert Crimson (#FF3B30).
- **Layout**: Sidebar navigation with a main content area featuring modular widgets.
- **Components**:
    - **Live Scanner View**: Animated scan lines showing "real-time" message interception.
    - **Hidden Message Analyzer**: Input area to "decipher" or scan text/files.
    - **Threat Level Indicator**: Circular gauge for device privacy status.
    - **Activity Log**: Scrolling list of detected patterns and hidden codes.
    - **Terminal Interface**: Interactive command-line simulation.

## 2. Technical Stack
- **Frontend**: React 19, Vite, Tailwind CSS.
- **Icons**: Lucide React.
- **Animations**: Framer Motion for data streams and scanning effects.
- **State Management**: React Hooks (useState, useEffect) for simulated real-time data.
- **Feedback**: Sonner for security alerts.

## 3. Implementation Steps
1. **Asset Generation**: Create high-quality security-themed background and bot avatar.
2. **Layout Structure**: Setup the main dashboard grid and sidebar.
3. **Core Components**:
    - `ScannerOverlay`: Framer motion scan effect.
    - `DetectorForm`: Tool to analyze text for steganography patterns.
    - `AlertFeed`: Real-time notification system.
    - `SecurityScore`: Visual representation of device safety.
4. **Logic Simulation**: Implement mock detection logic that "finds" hidden messages in sample text.
5. **Final Polish**: Add responsive mobile views and interactive terminal.
