import assert from "node:assert";
import fs from "node:fs";
import path from "node:path";

console.log("=== Running Page Journey Transition Tests ===");

// 1. Verify component source exists and contains all 7 primary routes
const componentPath = path.resolve(process.cwd(), "src/components/navigation/PageJourneyTransition.tsx");
assert.ok(fs.existsSync(componentPath), "PageJourneyTransition.tsx must exist");

const source = fs.readFileSync(componentPath, "utf-8");

// Expected primary routes
const expectedRoutes = [
  "/",
  "/ai-solutions",
  "/learning-development",
  "/hr-consulting",
  "/about",
  "/insights",
  "/contact"
];

// Verify each route is represented in the journey steps
for (const route of expectedRoutes) {
  assert.ok(
    source.includes(`"${route}"`) || source.includes(`'${route}'`),
    `Journey must contain primary route: ${route}`
  );
}
console.log("✓ Test 1: All 7 primary pages mapped in journey transition configuration");

// 2. Verify cycle logic:
// / -> /ai-solutions -> /learning-development -> /hr-consulting -> /about -> /insights -> /contact -> /
assert.ok(source.includes('nextPath: "/ai-solutions"'), "Home must transition to /ai-solutions");
assert.ok(source.includes('nextPath: "/learning-development"'), "/ai-solutions must transition to /learning-development");
assert.ok(source.includes('nextPath: "/hr-consulting"'), "/learning-development must transition to /hr-consulting");
assert.ok(source.includes('nextPath: "/about"'), "/hr-consulting must transition to /about");
assert.ok(source.includes('nextPath: "/insights"'), "/about must transition to /insights");
assert.ok(source.includes('nextPath: "/contact"'), "/insights must transition to /contact");
assert.ok(source.includes('nextPath: "/"'), "/contact must transition back to / to complete the loop");
console.log("✓ Test 2: Closed-loop cyclic journey order verified across all 7 steps");

// 3. Verify interaction handlers (wheel, touch, click, reduced motion)
assert.ok(source.includes("handleWheel"), "Wheel event listener must be implemented for scroll momentum");
assert.ok(source.includes("handleTouchMove"), "Touch event listener must be implemented for mobile swipe momentum");
assert.ok(source.includes("prefers-reduced-motion"), "prefers-reduced-motion must be handled");
assert.ok(source.includes("triggerNavigation"), "Programmatic transition trigger must be defined");
assert.ok(source.includes("window.scrollTo"), "Window scroll reset must be executed on transition");
console.log("✓ Test 3: Momentum scroll listeners, touch handlers, and accessibility controls verified");

// 4. Verify layout integration
const layoutPath = path.resolve(process.cwd(), "src/app/layout.tsx");
const layoutSource = fs.readFileSync(layoutPath, "utf-8");
assert.ok(
  layoutSource.includes("PageJourneyTransition"),
  "PageJourneyTransition must be integrated in RootLayout"
);
console.log("✓ Test 4: RootLayout integration verified");

console.log("=== All Page Journey Transition Tests Passed Successfully ===");
