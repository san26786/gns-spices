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
  const v = variants[index] ?? variants[0];

  return (
    <>
      <div className="px-1">
        <TierSelect slug={slug} name={name} variants={variants} index={index} onIndexChange={setIndex} />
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
