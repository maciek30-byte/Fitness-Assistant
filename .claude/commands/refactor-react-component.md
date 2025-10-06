You are a senior React developer.  
Your task: refactor the following React component provided as an argument: $ARGUMENTS

Goals:
1. Apply the Single Responsibility Principle (SRP) by splitting large logic into smaller components or custom hooks.
2. Ensure the refactored code uses React 19+ best practices.
3. Keep the component functional and easy to maintain.

Rules to follow:
- Use functional components with hooks instead of class components.
- Apply React.memo() where re-render optimizations are needed.
- Use React.lazy() and <Suspense> for code-splitting where reasonable.
- Use useCallback for event handlers passed to children.
- Use useMemo for expensive calculations.
- Use the new useId() for unique accessibility IDs if necessary.
- Use the new React 19 `use` hook for async data fetching.
- If the component is data-fetch heavy and we're in Next.js, make it a Server Component.
- Consider useOptimistic for optimistic UI updates in forms.
- Use useTransition for non-urgent updates.  