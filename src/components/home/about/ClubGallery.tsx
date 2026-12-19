import { useState } from "react";
import type { ClubIntroResponse } from "../../../services/clubIntroApi";
import heroImage from "../../../assets/images/landing-hero.webp";
import * as S from "./ClubGallery.styles";

type ClubGalleryProps = {
  banners: ClubIntroResponse[];
};

export default function ClubGallery({ banners }: ClubGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const slides = banners.filter((banner) => banner.bannerUrl);
  const visibleIndex = activeIndex < slides.length ? activeIndex : 0;
  const activeBanner = slides[visibleIndex];
  const caption = [activeBanner?.title, activeBanner?.subTitle]
    .map((value) => value?.trim())
    .filter((value) => value && !/^reverse[.]?$/i.test(value) && !/^남서울대학교.*동아리(?:\s*reverse)?[.]?$/i.test(value))
    .join(" · ");

  return (
    <S.Gallery aria-label="동아리 활동 사진">
      <S.PhotoFrame>
        <S.Photo
          key={activeBanner?.bannerUrl ?? "default"}
          src={activeBanner?.bannerUrl || heroImage}
          alt="REVERSE 동아리 활동 사진"
          loading="lazy"
          onError={(event) => {
            if (event.currentTarget.getAttribute("src") !== heroImage) {
              event.currentTarget.src = heroImage;
            }
          }}
        />
      </S.PhotoFrame>
      {slides.length > 1 && (
        <S.IndicatorList role="group" aria-label="배너 선택">
          {slides.map((banner, index) => (
            <S.IndicatorButton
              key={`${banner.bannerUrl}-${index}`}
              type="button"
              $active={visibleIndex === index}
              aria-label={`${index + 1}번째 배너 보기`}
              aria-pressed={visibleIndex === index}
              onClick={() => setActiveIndex(index)}
            />
          ))}
        </S.IndicatorList>
      )}
      {caption && <S.BannerCaption>{caption}</S.BannerCaption>}
    </S.Gallery>
  );
}
