// Pixel sizes of the BTS photos (orientation-corrected), so prints keep their real shape and
// never show larger than their resolution allows. New files dropped into /public/bts still
// appear; unknown sizes fall back to 4:3.
export const BTS_SIZES: Record<string, [number, number]> = {
  "307A5B6A-0529-418D-BD4E-65FA00EF3D76_4_5005_c.jpeg": [256, 342],
  "31FC8D00-39C6-4DFA-B09F-DE7EB695E571.JPG": [1536, 2048],
  "32D2B731-3947-453E-AEBB-60B4D456AA12_4_5005_c.jpeg": [342, 256],
  "4069720D-EECA-4F6A-98D5-A8045CADAC84_4_5005_c.jpeg": [542, 359],
  "41B53C9A-911F-4322-B3B5-544E7D29C2D2_4_5005_c.jpeg": [480, 360],
  "56B12D51-FB5C-4CC5-AF2D-10F7B0E438DE.JPG": [1536, 2048],
  "79D5553B-D7A0-4AC3-9AF2-66679BED517F_4_5005_c.jpeg": [256, 342],
  "8F20D3D0-D086-4A97-944F-CB0457EE287A.JPG": [1536, 2048],
  "9A637DD1-12B4-46B4-A4A1-7FBF72F76D4D.JPG": [2048, 1536],
  "C2E08FF7-C3C5-41B2-9081-54BE837C5CCC_4_5005_c.jpeg": [542, 359],
  "E1FDD763-4FF9-4AD2-B4AE-6C8CA392D309.JPG": [2048, 1536],
  "F23B23F0-00B2-4CA7-98A6-894920BEE6A1.JPG": [1535, 2316],
  "FC3748A9-4511-45B5-B042-1B1AD03FE918.JPG": [2048, 1536],
};
export type BtsImage = { src: string; w: number; h: number };
