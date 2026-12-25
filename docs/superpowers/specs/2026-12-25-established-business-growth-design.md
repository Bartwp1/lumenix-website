# Established-Business Growth Design

## Approved direction

Add a focused set of business-development assets for established brands, procurement teams, agencies, and repeat buyers. The work must not invent client results, savings percentages, testimonials, or watch-related content.

## Selected approach

Use a balanced interactive approach rather than content-only publishing or a large generic resource library:

1. **Established-brands page** explaining cost control, supplier governance, recurring operations, and how savings can remain possible after commission.
2. **After-commission calculator** with an editable illustrative scenario, explicit formula, commission base, and savings/additional-cost result.
3. **Buyer-resource hub** with practical RFQ, quotation-comparison, supplier-verification, and reorder-control downloads, plus a factory-direct-versus-agent guide.
4. **Deployment and rollback guide** covering GitHub Actions, secrets, manual runs, production verification, and rollback.

## Constraints

- Use the existing React + TypeScript + Vite + vite-react-ssg architecture and original Lumenix colours.
- Keep calculator examples explicitly illustrative; no guaranteed savings or customs/tax quotations.
- Use only fixed internal links and no user-controlled redirect targets.
- Do not include client/supplier identities, confidential prices, watch content, regulated products, or unsupported testimonials.
- Keep current accessibility, responsive layouts, metadata, and conversion flows intact.
- Deploy through the existing GitHub Actions workflow after all tests pass.

## Testing

- Unit-test calculator totals, commission, savings, additional-cost cases, zero values, and invalid input clamping.
- Validate every static route, metadata, schema, download, and excluded term.
- Exercise the calculator on desktop and mobile and run the existing full browser suite.
- Confirm GitHub Actions succeeds and the new routes work on the live domain.
