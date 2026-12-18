'use client';

import { useState } from 'react';
import type { CatalogVariant } from '@/lib/catalog';
import { ShopAddToCart, type ShopPack } from './ShopAddToCart';
import { TierSelect } from './TierSelect';

/**
 * The tier picker and buy/enquire buttons of a shop card. They share the
 * selected tier so Enquire can carry it, with its pack size, into the contact form.
 */
export function ShopCardActions({
  slug,
  name,
  image,
  variants,
  packs,
}: {
  slug: string;
  name: string;
  image: string | null;
  variants: CatalogVariant[];
  packs?: ShopPack[];
}) {
  const [index, setIndex] = useState(0);
  // A single-tier product sold in real packs lists those pack sizes, as its product page does.
  const shown =
    variants.length === 1 && packs?.length
      ? [{ ...variants[0]!, pack: [...new Set(packs.map((p) => (p.weightGrams >= 1000 ? `${p.weightGrams / 1000}kg` : `${p.weightGrams}g`)))].join(' · ') }]
      : variants;
  const v = shown[index] ?? shown[0];

  return (
    <>
      <div className="px-1">
        <TierSelect slug={slug} name={name} variants={shown} index={index} onIndexChange={setIndex} />
      </div>
      {packs && (
        <div className="px-1">
          <ShopAddToCart
            slug={slug}
            name={name}
            image={image}
            packs={packs}
            tier={v ? (v.tier ?? 'House Selection') : null}
            tierPack={v?.pack ?? null}
          />
        </div>
      )}
    </>
  );
}
