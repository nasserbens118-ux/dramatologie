# Dramaturgui Services - Development Notes

## Architecture Decisions

1. **Tech Stack**: React + TypeScript (via Vite). This provides maximum velocity for MVP iteration while ensuring strong typing for a maintainable codebase.
2. **Styling**: Vanilla CSS (`src/index.css`) with a global design system using CSS Variables. Chosen to ensure maximum control over the premium aesthetic (dark mode, glassmorphism) without relying on external UI libraries that might look generic.
3. **Mock Data Layer**: Implemented `src/services/mockDb.ts` using asynchronous methods (`Promise` and `setTimeout`) to simulate network latency. This ensures that the frontend code (like loading states in the Auth Context) is already structured for a real backend (e.g., Firebase/Supabase) swap in the future.
4. **Authentication**: Simulated using React Context (`AuthContext.tsx`). We bypass a real password login for the MVP and instead provide a Demo Portal where the user can log in as a Client, Expert, or Admin to immediately showcase the role-based dashboards during a pitch.
5. **Routing**: `react-router-dom` is used. A `ProtectedRoute` component ensures that only the appropriate roles can access their respective dashboards.

## Next Steps for Future Iterations
- Connect `mockDb` to Supabase/Firebase.
- Add form handling libraries (e.g., React Hook Form + Zod) for script submissions.
- Implement real file uploads for the scripts.
