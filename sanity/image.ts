import imageUrlBuilder from '@sanity/image-url';
import type { SanityImageSource } from '@sanity/image-url/lib/types/types';
import { sanityClient } from './client';

const builder = imageUrlBuilder(sanityClient);

/**
 * Sanity 이미지 소스를 받아 완전한 URL로 변환합니다.
 * @param source - Sanity 이미지 객체 (예: post.mainImage)
 * @returns - 이미지 URL 빌더 인스턴스
 */
export function urlFor(source: SanityImageSource) {
  return builder.image(source);
}
