import type { DocumentaryClaim, Source, TimelineEntry } from "@/types/content";

/**
 * Validates that incident-specific claims and timeline entries reference at least
 * one traceable source, and that every referenced source ID exists in the source map.
 */
export function validateClaimSources(
  claims: DocumentaryClaim[],
  sources: Source[],
): string[] {
  const sourceIds = new Set(sources.map((source) => source.id));
  const errors: string[] = [];

  for (const claim of claims) {
    const requiresSource =
      claim.classification === "confirmed" ||
      claim.classification === "reported";

    if (requiresSource && claim.sourceIds.length === 0) {
      errors.push(
        `Claim "${claim.id}" (${claim.classification}) must include at least one sourceId.`,
      );
    }

    for (const sourceId of claim.sourceIds) {
      if (!sourceIds.has(sourceId)) {
        errors.push(
          `Claim "${claim.id}" references unknown sourceId "${sourceId}".`,
        );
      }
    }
  }

  return errors;
}

export function validateTimelineSources(
  entries: TimelineEntry[],
  sources: Source[],
): string[] {
  const sourceIds = new Set(sources.map((source) => source.id));
  const errors: string[] = [];

  for (const entry of entries) {
    if (entry.sourceIds.length === 0) {
      errors.push(
        `Timeline entry "${entry.id}" must include at least one sourceId.`,
      );
    }

    for (const sourceId of entry.sourceIds) {
      if (!sourceIds.has(sourceId)) {
        errors.push(
          `Timeline entry "${entry.id}" references unknown sourceId "${sourceId}".`,
        );
      }
    }
  }

  return errors;
}
