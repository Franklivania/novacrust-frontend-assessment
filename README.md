# Novacrust Frontend Assessment

A cryptocurrency conversion application built with React and TypeScript. The application allows users to convert between various cryptocurrencies and fiat currencies, with support for multiple conversion pairs including ETH, USDT, NGN, USD, CELO, TON, and BNB.

## Technologies Used

- **React** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React Router** - Client-side routing
- **Zod** - Schema validation
- **Class Variance Authority** - Component variant management
- **Iconify React** - Icon library
- **ESLint** - Code linting

## Features

- Crypto to Cash conversion interface with real-time amount calculation
- Multiple conversion pairs (ETH-NGN, USDT-CELO, USDT-TON, USDT-BNB, USDT-NGN, USDT-USD, ETH-USD, USDT-ETH)
- Form validation for transaction inputs
- Payment method selection (Pay From / Pay To)
- Responsive design with mobile and desktop layouts
- Success page after transaction submission
- Coming soon pages for Cash to Crypto and Crypto to Flat Loan features

## Setup Instructions

1. Install dependencies:
   ```bash
   npm install
   ```
   or if using bun:
   ```bash
   bun install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```
   or
   ```bash
   bun run dev
   ```

3. Build for production:
   ```bash
   npm run build
   ```

4. Preview production build:
   ```bash
   npm run preview
   ```

5. Run linter:
   ```bash
   npm run lint
   ```

## Running Directives

- Development: `npm run dev` or `bun dev`

The application will be available at `http://localhost:5173` (or the port Vite assigns) when running the dev server.

## Assumptions and Trade-offs

1. **Static Conversion Rates**: Conversion rates are defined as constants in `src/types/conversions.tsx` to enable standalone functionality without requiring a backend API.

2. **Simulated Transaction Flow**: Transaction submission includes a simulated 1-second delay to demonstrate the loading state and user feedback flow.

3. **Zod Validation**: Form validation is implemented using Zod for type-safe schema validation that integrates seamlessly with TypeScript, ensuring data integrity at the form level.

4. **Static Payment Options**: Payment method options are defined as static data to showcase the UI structure and selection flow.

5. **Coming Soon Features**: The "Cash to Crypto" and "Crypto to Flat Loan" features display "Coming Soon" pages with email collection forms.

6. **Stateless Form Design**: Form data is not persisted across page refreshes or navigation.

7. **Type-Safe Conversion System**: A comprehensive type system is implemented for conversion pairs using TypeScript, ensuring compile-time safety for all currency conversions and preventing invalid conversion combinations.

8. **Component-Based Architecture**: UI components are built as reusable, composable modules (atoms, UI primitives) to promote maintainability and consistency across the application.

9. **Responsive Design Priority**: The application is designed mobile-first with responsive breakpoints, ensuring optimal user experience across all device sizes.

10. **Accessibility Considerations**: Basic accessibility features are implemented including ARIA labels, semantic HTML, and keyboard navigation support to improve usability for all users.
