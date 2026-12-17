import type { CSSProperties, ReactNode } from "react";

export interface NavLink {
  label: string;
  href: string;
  comingSoon?: boolean;
}

export interface CallToAction {
  label: string;
  href: string;
}

export interface HeroImage {
  src: string;
  alt: string;
}

export interface HeroProps {
  title?: string;
  description?: string;
  topRowImages?: HeroImage[];
  bottomRowImages?: HeroImage[];
  topSpeed?: number;
  bottomSpeed?: number;
  className?: string;
}

export interface AccordionItem {
  id: string;
  title: string;
  content: ReactNode;
}

export interface AboutSectionProps {
  id?: string;
  title: ReactNode;
  description: string;
  items: AccordionItem[];
  defaultOpenId?: string;
  images: [{ src: string; alt: string }, { src: string; alt: string }];
  className?: string;
}

export interface TiltedPhotoPairProps {
  images: [{ src: string; alt: string }, { src: string; alt: string }];
  frameColor?: string;
  blobColor?: string;
  blobOpacity?: number;
  decor?: ReactNode;
  className?: string;
}

export interface SwingProps {
  children: ReactNode;
  angle?: number;
  duration?: number;
  originX?: string;
  originY?: string;
  as?: "div" | "li" | "article";
  className?: string;
}

export interface PinMarkerProps {
  color: string;
  length?: number;
  dotSize?: number;
  stringColor?: string;
  stringWidth?: number;
  tilt?: number;
  className?: string;
}

export interface PinCardItem {
  id: string;
  title: string;
  description: string;
  pinColor: string;
  href?: string;
}

export interface PinCardProps extends PinCardItem {
  swingAngle?: number;
  className?: string;
}

export interface WhatWeDoProps {
  id?: string;
  title: string;
  subtitle: string;
  items: PinCardItem[];
  className?: string;
}

export type IconName =
  | "braces"
  | "brain"
  | "database"
  | "shield"
  | "palette"
  | "cloud"
  | "users"
  | "code"
  | "rocket"
  | "trophy"
  | "book-open"
  | "wrench";

export interface IconProps {
  name: IconName;
  size?: number | string;
  strokeWidth?: number;
  className?: string;
}

export interface IconCircleProps {
  icon: IconName;
  color: string;
  size?: number;
  iconSize?: number;
  iconColor?: string;
  className?: string;
}

export interface ResourceItem {
  id: string;
  label: string;
  title: string;
  description: string;
  icon: IconName;
  color: string;
  href: string;
}

export interface ResourceRowProps extends ResourceItem {
  index: number;
  className?: string;
  style?: CSSProperties;
}

export interface ResourcesHubProps {
  id?: string;
  title: string;
  subtitle: string;
  items: ResourceItem[];
  className?: string;
}

export interface AuthorChipProps {
  name: string;
  role: string;
  photo: {
    src: string;
    alt: string;
  };
  className?: string;
}

export interface PagerDotsProps {
  count: number;
  activeIndex: number;
  onSelect: (index: number) => void;
  getLabel?: (index: number, count: number) => string;
  className?: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: {
    name: string;
    role: string;
    photo: {
      src: string;
      alt: string;
    };
  };
}

export interface TestimonialSlideProps extends TestimonialItem {
  className?: string;
}

export interface SlideCarouselProps<T> {
  items: T[];
  getKey: (item: T) => string;
  renderItem: (
    item: T,
    ctx: { index: number; isActive: boolean; total: number },
  ) => ReactNode;
  position: number;
  onPositionChange: (next: number) => void;
  ariaLabel: string;
  getSlideLabel?: (item: T, index: number, total: number) => string;
  liveRegion?: "off" | "polite";
  className?: string;
}

export interface CommunityVoicesProps {
  id?: string;
  title: string;
  testimonials: TestimonialItem[];
  autoplay?: boolean;
  interval?: number;
  background?: string;
  className?: string;
}

export interface PromoBannerProps {
  background?: string;
  radius?: number;
  mediaSide?: "left" | "right";
  media: ReactNode;
  children: ReactNode;
  className?: string;
}

export interface CTABannerProps {
  id?: string;
  title: string;
  description: string;
  cta: {
    label: string;
    href: string;
  };
  images: [{ src: string; alt: string }, { src: string; alt: string }];
  background?: string;
  className?: string;
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  id: string;
  heading: string;
  links: FooterLink[];
  headingMaxWidth?: string;
}

export interface FooterLinkColumnProps extends FooterColumn {
  className?: string;
}

export interface FitWordmarkProps {
  text: string;
  color?: string;
  widthRatio?: number;
  fontFamily?: string;
  fontWeight?: number;
  className?: string;
}

export interface FooterProps {
  logoSrc: string;
  logoAlt: string;
  columns: FooterColumn[];
  wordmark: string;
  wordmarkFont?: string;
  className?: string;
}

export interface ImpactTone {
  panel: string;
  main: string;
  deep: string;
  accentA: string;
  accentB: string;
}

export type ShapeName = "bloom" | "cloud" | "pebble" | "squircle";

export interface ShapeSpec {
  lobes: number;
  amp: number;
  phase: number;
  jLobes: number;
  jAmp: number;
  jPhase: number;
  n?: number;
  sx?: number;
  sy?: number;
  rotate?: number;
}

export interface ShapedPhotoProps {
  shape: ShapeName;
  src: string;
  alt: string;
  size: string;
  className?: string;
  objectPosition?: string;
}

interface ImpactItemBase {
  id: string;
  shape: ShapeName;
  label: string;
  text: string;
  tone: ImpactTone;
}

export type ImpactItem = ImpactItemBase &
  (
    | { image: HeroImage; icon?: never; objectPosition?: string }
    | { image?: never; icon: IconName; objectPosition?: never }
  );

export type ImpactCardProps = ImpactItem & {
  index: number;
  total: number;
  className?: string;
};

interface ImpactVisualBase {
  shape: ShapeName;
  tone: ImpactTone;
  echo?: boolean;
  className?: string;
}

export type ImpactVisualProps = ImpactVisualBase &
  (
    | { image: HeroImage; icon?: never; objectPosition?: string }
    | { image?: never; icon: IconName; objectPosition?: never }
  );

export interface DisplayHeadingProps {
  headingId: string;
  eyebrowId: string;
  eyebrow: string;
  title: string;
  accent?: string;
  accentColor?: string;
  description?: string;
  className?: string;
}

export interface EyebrowPillProps {
  id?: string;
  label: string;
  showDots?: boolean;
  className?: string;
}

export interface CarouselControlsProps {
  count: number;
  activeIndex: number;
  onPrev: () => void;
  onNext: () => void;
  prevLabel?: string;
  nextLabel?: string;
  className?: string;
}

export interface FanCarouselRenderContext {
  index: number;
  offset: number;
  isActive: boolean;
  total: number;
}

export interface FanCarouselProps<T> {
  items: T[];
  getKey: (item: T) => string;
  renderItem: (item: T, ctx: FanCarouselRenderContext) => ReactNode;
  position: number;
  onPositionChange: (next: number) => void;
  ariaLabel: string;
  getSlideLabel?: (item: T, index: number, total: number) => string;
  tilt?: number;
  arc?: number;
  className?: string;
}

export interface CommunityImpactProps {
  id?: string;
  title: string;
  highlight: string;
  accent?: string;
  description: string;
  stats: ImpactItem[];
  background?: string;
  accentColor?: string;
  className?: string;
}

export interface ArrowLinkProps {
  label: string;
  href: string;
  srLabel?: string;
  stretch?: boolean;
  className?: string;
}

export interface SectionIntroProps {
  headingId: string;
  title: string;
  highlight: string;
  description: string;
  highlightColor?: string;
  descriptionAlign?: "center" | "end";
  className?: string;
}

export interface TrackItem {
  id: string;
  title: string;
  description: string;
  color: string;
  icon: IconName;
  href: string;
}

export interface TrackCardProps extends TrackItem {
  index: number;
  ctaLabel?: string;
  onOpen: () => void;
  className?: string;
}

export interface TechTracksProps {
  id?: string;
  title: string;
  highlight: string;
  description: string;
  tracks: TrackItem[];
  className?: string;
}

export interface TabItem {
  id: string;
  label: string;
}

export interface TabsProps {
  items: TabItem[];
  value: string;
  onChange: (id: string) => void;
  ariaLabel: string;
  idPrefix?: string;
  activeColor?: string;
  className?: string;
}

export interface PillButtonProps {
  label: string;
  icon?: ReactNode;
  onClick?: () => void;
  ariaLabel?: string;
  ariaHasPopup?: "dialog";
  className?: string;
}

export interface ThumbnailStripProps {
  images: { src: string; alt?: string }[];
  max?: number;
  className?: string;
}

export interface LightboxProps {
  open: boolean;
  title: string;
  images: {
    src: string;
    alt: string;
    /** Real size, so the photo's space is right before it loads. */
    width?: number;
    height?: number;
    /** Shows a download button for this photo. */
    downloadUrl?: string;
  }[];
  startIndex?: number;
  onClose: () => void;
}

export interface UnderConstructionProps {
  label?: string;
  background?: string;
  xColor?: string;
  textColor?: string;
  rounded?: number;
  minHeight?: number | string;
  xOverText?: boolean;
  className?: string;
}

export interface EventItem {
  id: string;
  title: string;
  description: string;
  cover: { src: string; alt: string };
  date?: string;
  dateTime?: string;
  href?: string;
  linkLabel?: string;
  gallery?: { src: string; alt: string }[];
}

export interface EventCardProps extends EventItem {
  onViewMoments?: (eventId: string) => void;
  viewMomentsLabel?: string;
  className?: string;
}

export interface EventTab {
  id: string;
  label: string;
  events: EventItem[];
  emptyLabel?: string;
}

export interface EventsSectionProps {
  id?: string;
  title: string;
  subtitle: string;
  tabs: EventTab[];
  defaultTab?: string;
  className?: string;
}

export interface ProjectsPlaceholderProps {
  label?: string;
  className?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  signature: string;
  date: string;
  dateTime?: string;
  photo: {
    src: string;
    alt: string;
    objectPosition?: string;
  };
  shape: {
    src: string;
    scale: number;
  };
}

export interface BadgeLayout {
  cardW: number;
  cardWTablet: number;
  cardWMobile: number;
  cardH: number;
  cardTop: number;
  gap: number;
  trackBottomPadding: number;
  dropTriggerInset: number;
  initialDropStagger: number;
  defaultSpeed: number;
  portrait: {
    diameter: number;
    top: number;
  };
  shapeAnchor: {
    x: number;
    y: number;
  };
  name: {
    top: number;
    lineHeight: number;
    size: number;
  };
  role: {
    top: number;
    lineHeight: number;
    size: number;
  };
  footer: {
    bottom: number;
    lineHeight: number;
    left: number;
    right: number;
    signatureSize: number;
    dateSize: number;
  };
  dropHide: number;
  strapOffset: number;
  breakpoints: {
    tablet: number;
    desktop: number;
  };
  neckTag: {
    width: number;
    height: number;
    cardLeft: number;
    cardWidth: number;
    logoTop: number;
    logoWidth: number;
    logoAssetWidth: number;
    logoAssetHeight: number;
  };
  shapeAssetWidth: number;
}

export interface NeckTagProps {
  src: string;
  logoSrc?: string;
  alt?: string;
  className?: string;
}

export interface BadgeShapeProps {
  src: string;
  scale: number;
  className?: string;
}

export interface BadgePortraitProps {
  src: string;
  alt: string;
  objectPosition?: string;
  grayscale?: boolean;
  priority?: boolean;
  className?: string;
}

export interface BadgeFooterProps {
  name: string;
  role: string;
  signature: string;
  date: string;
  dateTime?: string;
  className?: string;
}

export interface BandHeadingProps {
  headingId: string;
  title: string;
  subtitle: string;
  background?: string;
  className?: string;
}

export interface DropMarqueeProps<T> {
  items: T[];
  renderItem: (item: T, index: number, isClone?: boolean) => ReactNode;
  getKey: (item: T) => string;
  speed?: number;
  paused?: boolean;
  pauseOnHover?: boolean;
  started: boolean;
  ariaLabel: string;
  className?: string;
}

export interface MotionToggleProps {
  paused: boolean;
  onToggle: () => void;
  labelPause?: string;
  labelPlay?: string;
  className?: string;
}

export interface TeamBadgeProps {
  member: TeamMember;
  neckTagSrc: string;
  logoSrc?: string;
  priority?: boolean;
  className?: string;
}

export interface TeamSectionProps {
  id?: string;
  title: string;
  subtitle: string;
  members: TeamMember[];
  neckTagSrc: string;
  logoSrc?: string;
  speed?: number;
  className?: string;
}
