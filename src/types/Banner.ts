import type { ReactNode } from "react";

export interface BannerProps{
    id:string;
    mobileImage:string;
    desktopImage:string;
    icon:string;
    title:string;
    text:string|null;
    isOut:boolean;
    commingSoon:string|null;
    btn:{id:string;btnText:string}[];
    extraInfo:{id:string;text:string;bgColor:string;icon?:ReactNode}[]
}
export interface BannerSlidesProps{
    banner:BannerProps
}