/* useful-indeed: the drawings and the calendar of the homepage. Every drawing lives in a 100 x 100 box, bottom at y = 98.
   "fill|path;fill|path". Fill letters: see C. A shape starting with o = circle (cx cy r), e = ellipse (cx cy rx ry). "!" = no outline. "-" = line only. */
window.UI_SEASON = (() => {
const C = {k:"#17140f",w:"#fffdf7",r:"#e23d2e",y:"#ffd23f",g:"#2f9e5b",b:"#3f7be0",p:"#ff8fb0",o:"#ff8a3c",v:"#8e6bea",n:"#a9743f",t:"#35b6b4",c:"#f6e3b4",d:"#1f6b46",l:"#8fd67c",s:"#a9d5f7",m:"#8f1d2c",u:"#e0a526",q:"#b9b7a6",i:"#2b3a8f"};
const A = {
// new year
bottle:"d|M38 98V52c0-9 6-10 6-20V14h12v18c0 10 6 11 6 20v46z;y|M43 14h14V4H43z;w|M38 60h24v22H38z;-|M44 68h12M44 74h8",
glass:"y|M33 30h34c0 20-6 30-17 30S33 50 33 30z;-|M30 14c0 34 4 46 20 46s20-12 20-46;-|M50 60v36M34 97h32;!w|o44 40 3;!w|o55 46 3;!w|o50 33 2.5",
partyhat:"p|M50 8L78 92c-18 8-38 8-56 0z;!y|M39 41l24 12 3 11-31-13zM31 65l41 17 3 8-47-17z;y|o50 10 9",
clock:"w|o50 52 44;-|M50 14v7M50 83v7M12 52h7M81 52h7;!k|M47 52V24h6v28zM50 49l-20-19-4 4 20 21z;r|o50 52 5",
balloon:"r|M50 6c20 0 30 15 30 31 0 18-15 33-30 33S20 55 20 37C20 21 30 6 50 6z;r|M50 70l-7 9h14z;-|M50 79c-8 6 6 11 0 20;!w|M31 32c1-8 6-13 11-14l1 5c-4 2-6 5-7 10z",
rocket:"r|M40 58V24L52 6l12 18v34z;y|M40 34h24v8H40z;n|M50 58h5v40h-5z;!o|M42 58h20l-4 12-6-6-6 6z",
popper:"b|M14 92L34 40l28 28z;!y|M24 66l13 13-11 4-6-6z;-|M58 44c4-10 14-8 12-20M66 54c10-6 14 2 22-6;!r|o82 26 5;!y|o62 18 4;!p|o88 62 4;!l|o48 26 4;!v|o76 74 4",
// lunar new year, moon festival
lantern:"u|M36 14h28v8H36zM36 76h28v8H36z;r|M36 22h28c18 8 18 46 0 54H36c-18-8-18-46 0-54z;-|M50 22v54M41 22c-9 16-9 38 0 54M59 22c9 16 9 38 0 54;-|M50 14V2M50 84v14M44 86v9M56 86v9",
packet:"r|M22 6h56v90H22z;u|M22 6h56L50 40z;y|o50 42 11;-|M46 42h8M50 38v8",
blossom:"-|M8 96C28 70 34 60 58 42S84 16 92 6M40 58c14 4 26 2 36 8;p|o58 42 9;p|o84 16 8;p|o36 62 8;p|o76 66 8;p|o22 78 6;!y|o58 42 3;!y|o84 16 3;!y|o36 62 3;!y|o76 66 3",
tangerine:"o|e50 64 40 33;l|M50 32c4-18 20-24 34-20-4 16-18 24-34 20z;-|M50 34v-10;!w|M24 56c3-8 8-12 14-14l2 5c-5 2-8 6-10 11z",
drum:"r|M14 34h72v44c-20 14-52 14-72 0z;c|e50 34 36 13;-|M14 52l18 30 18-32 18 32 18-30",
mooncake:"n|M12 60c0-10 76-10 76 0v22c0 12-76 12-76 0z;u|M12 60c-2-14 8-10 10-18s12-4 17-9 15-3 22 0 13 1 17 9 12 4 10 18c-8 12-68 12-76 0z;-|o50 52 12;-|M50 42v20M40 52h20",
rabbit:"w|M36 40C22 10 34 0 42 12c4 8 5 18 5 26M56 38c2-20 10-34 18-28 7 7-2 22-10 32;w|e52 56 24 20;w|M30 98c-10-16 4-28 22-28s32 12 24 28z;!p|o42 60 3.500;!p|o64 60 3.500;!k|o45 53 3;!k|o60 53 3;-|M49 62l3.500 3 3.500-3",
fullmoon:"c|o50 50 46;!u|e36 34 9 7;!u|e64 58 12 9;!u|e34 68 6 5;!u|e66 28 5 4",
// hearts and flowers
heart:"r|M50 92C10 62 4 42 8 28 14 8 40 8 50 28 60 8 86 8 92 28c4 14-2 34-42 64z;!w|M20 36c0-9 5-14 11-15l1 6c-4 1-6 4-6 9z",
pinkheart:"p|M50 92C10 62 4 42 8 28 14 8 40 8 50 28 60 8 86 8 92 28c4 14-2 34-42 64z",
letter:"w|M8 26h84v60H8z;-|M8 26l42 36 42-36M8 86l30-32M92 86L62 54;r|M50 74C36 64 34 56 38 51c4-5 10-3 12 2 2-5 8-7 12-2 4 5 2 13-12 23z",
rose:"d|M48 46h5v52h-5z;g|M50 80c12-14 24-12 30-8-8 10-20 14-30 8z;g|M50 68C38 56 28 58 22 62c6 10 18 12 28 6z;r|M50 52C30 52 24 34 30 14c8 6 12 2 20-8 8 10 12 14 20 8 6 20 0 38-20 38z;-|M38 24c4 14 20 14 24 0M44 40c6 4 10 2 14-4",
tulip:"d|M48 48h5v50h-5z;g|M50 96C30 90 24 72 24 58c14 6 24 20 26 38zM52 96c18-6 24-20 24-32-12 4-22 16-24 32z;p|M28 12l12 12L50 6l10 18 12-12c6 26-4 42-22 42S22 38 28 12z",
tulip2:"d|M48 48h5v50h-5z;g|M50 96C30 90 24 72 24 58c14 6 24 20 26 38zM52 96c18-6 24-20 24-32-12 4-22 16-24 32z;y|M28 12l12 12L50 6l10 18 12-12c6 26-4 42-22 42S22 38 28 12z",
mimosa:"-|M50 98C50 70 46 50 60 14M52 70C40 58 32 50 24 44M52 58c14-6 24-10 32-10;y|o60 14 9;y|o44 26 9;y|o68 32 9;y|o50 42 9;y|o26 44 8;y|o38 56 8;y|o84 48 8;y|o70 54 8;y|o22 62 6",
daisy:"w|M50 50c-16-20-10-40 0-40s16 20 0 40c20-16 40-10 40 0s-20 16-40 0c16 20 10 40 0 40s-16-20 0-40c-20 16-40 10-40 0s20-16 40 0z;y|o50 50 12",
bouquet:"d|M44 60h12l4 38H40z;c|M22 46h56L58 98H42z;r|o32 32 14;p|o56 22 15;y|o72 40 13;w|o48 44 12;!y|o48 44 4;-|M34 74l32-6",
mug:"w|M18 30h52v52c0 10-6 14-12 14H30c-6 0-12-4-12-14z;-|M70 42c24-4 24 34 0 32;r|M44 72C32 64 30 57 33 53c4-4 9-2 11 2 2-4 7-6 11-2 3 4 1 11-11 19z;-|M34 20c-4-6 4-8 0-15M52 20c-4-6 4-10 0-16",
// spring
clover:"-|M50 58c0 18-6 30-14 40;g|M50 52C30 60 14 50 18 38c4-10 16-6 32 14C36 32 36 14 48 12c12 0 14 18 2 40 16-20 32-22 34-10 2 14-14 18-34 10z",
clover2:"-|M50 60v38;l|M50 56C28 70 10 58 16 44c4-10 20-8 34 12C34 32 36 10 50 10s16 22 0 46c14-20 30-22 34-12 6 14-12 26-34 12z",
greenhat:"d|M26 14h48l4 56H22z;y|M23 54h54l1 14H22z;w|M42 52h16v18H42z;d|M4 70h92v14H4z",
pot:"k|M16 46h68c8 30 0 50-12 50H28c-12 0-20-20-12-50z;k|M10 38h80v10H10z;y|o30 30 9;y|o46 24 10;y|o62 26 10;y|o74 32 8;y|o38 34 8;y|o56 34 8",
powder:"c|M10 58h80c0 24-16 38-40 38S10 82 10 58z;p|M14 58c8-30 24-46 36-46s28 16 36 46z;-|M26 74h48",
powder2:"c|M10 58h80c0 24-16 38-40 38S10 82 10 58z;t|M14 58c8-30 24-46 36-46s28 16 36 46z;-|M26 74h48",
watergun:"y|M8 34h60v24H8z;b|M68 40h24v12H68z;r|M20 58h18v28c-4 6-14 6-18 0z;!s|o94 24 4;!s|o86 16 3;!s|o96 66 3",
splat:"!p|M50 14c8 0 8 14 16 14s14-10 20-4-6 16-2 24 14 10 10 18-16 0-22 6 2 20-8 20-8-14-16-16-18 10-24 2 6-16 2-24S10 42 16 34s16 4 22-2 2-18 12-18z;!p|o88 86 5;!p|o10 78 4",
bunny:"w|M36 46C20 16 30-2 40 8c6 8 8 22 8 36M54 44C54 22 60 4 70 6c12 4 4 26-8 42;!p|M37 36c-6-12-4-20-1-20 4 2 6 12 6 20zM58 36c0-10 4-20 8-20 4 4-1 14-5 21z;w|e51 66 32 30;!k|o40 60 3.500;!k|o62 60 3.500;p|M47 69h8l-4 5z;-|M51 74v5M34 74l-16-3M34 78l-15 4M68 74l16-3M68 78l15 4",
egg:"b|M50 6c22 0 36 32 36 54 0 24-16 36-36 36S14 84 14 60C14 38 28 6 50 6z;y|M16 48l11 10 12-10 11 10 12-10 11 10 11-10c2 6 2 12 2 18L73 78 62 68 50 78 39 68 27 78 14 66c0-6 0-12 2-18z",
egg2:"p|M50 6c22 0 36 32 36 54 0 24-16 36-36 36S14 84 14 60C14 38 28 6 50 6z;!w|o36 40 6;!w|o62 32 6;!w|o50 60 7;!w|o72 58 6;!w|o28 64 6;!w|o62 80 6;!w|o40 82 5",
chick:"y|e50 62 34 34;y|o50 30 22;o|M68 28l14 6-14 6z;!k|o56 26 3.500;-|M26 60c4 14 18 16 26 6M42 96v3M58 96v3",
globe:"s|o50 50 44;g|M22 18c16-2 26 6 22 16s-16 8-14 20-10 10-18 2c-6-14 0-30 10-38zM62 40c12-6 24-2 30 8 0 16-8 28-18 34-10-2-6-14-14-20s-6-18 2-22zM56 8c10 0 20 6 26 14-10 6-24 2-26-14z",
tree:"n|M43 60h14v38H43z;g|M50 4c18 0 26 14 24 24 12 4 14 22 4 30-8 8-48 8-56 0-10-8-8-26 4-30C24 18 32 4 50 4z",
sprout:"-|M50 98V46;l|M50 54C46 30 28 22 10 24c2 22 20 34 40 30z;g|M50 46c0-22 18-34 38-32 0 22-18 36-38 32z",
windmill:"w|M46 44h8l4 54H42z;w|M50 40C44 24 46 8 50 0c4 8 6 24 0 40zM50 40c16 2 28 12 34 20-10 0-26-6-34-20zM50 40c-6 14-20 22-32 22 4-8 18-20 32-22z;r|o50 40 5",
// people
hardhat:"y|M12 66c0-34 18-50 38-50s38 16 38 50z;y|M4 66h92v13H4z;u|M42 14h16v52H42z",
wrench:"q|M20 86l40-42c-6-18 6-34 24-34L72 26l4 10 10 4 10-12c4 18-12 30-28 26L32 98c-8 4-18-4-12-12z",
hammer:"n|M46 34h11v64H46z;q|M22 12h44c14 0 20 8 20 18H70l-6 8H22z",
cone:"o|M42 8h16l22 76H20z;w|M36 32h28l5 18H31zM27 62h46l4 12H23z;o|M8 84h84v13H8z",
tie:"b|M38 6h24l-6 14 14 54-20 24-20-24 14-54z;-|M40 20h20;!w|M38 44l26 14 2 9-30-16zM34 62l32 17-6 8-28-15z",
moustache:"k|M50 44c8-14 24-12 28 0 4 8 14 8 18 0 2 22-34 30-46 10-12 20-48 12-46-10 4 8 14 8 18 0 4-12 20-14 28 0z",
trophy:"y|M28 8h44v26c0 18-8 28-22 28S28 52 28 34z;-|M28 16H12c0 18 6 26 18 28M72 16h16c0 18-6 26-18 28;u|M46 62h8v16h-8z;n|M30 78h40v19H30z;!w|M50 18l4 8 9 1-7 6 2 9-8-4-8 4 2-9-7-6 9-1z",
// ocean
fish:"o|M8 50c16-30 48-30 64-4l22-18c-4 14-4 30 0 44L72 54C56 80 24 80 8 50z;!w|M44 28c6 14 6 30 0 45l8-3c6-12 6-26 0-39z;!k|o26 46 4",
fish2:"y|M8 50c16-30 48-30 64-4l22-18c-4 14-4 30 0 44L72 54C56 80 24 80 8 50z;!b|M44 28c6 14 6 30 0 45l8-3c6-12 6-26 0-39z;!k|o26 46 4",
crab:"r|e50 66 30 22;r|M22 52C2 44 4 22 18 20l2 12 10-8c4 14-2 22-8 28zM78 52c20-8 18-30 4-32l-2 12-10-8c-4 14 2 22 8 28z;-|M26 82L14 94M36 86l-6 11M74 82l12 12M64 86l6 11M42 46v-9M58 46v-9;w|o42 36 5;w|o58 36 5;!k|o42 36 2;!k|o58 36 2;-|M42 72c5 4 11 4 16 0",
coral:"p|M44 98C46 74 20 74 18 44c0-8 10-8 11 0 1 10 6 14 12 14C42 40 34 26 40 12c4-7 12-4 11 3-2 14 2 24 3 38 8-2 12-8 12-18 0-8 11-8 11 0 0 24-20 26-21 63z",
shell:"p|M50 92L10 50C14 22 32 10 50 10s36 12 40 40z;-|M50 92L30 18M50 92V10M50 92l20-74M50 92L14 36M50 92l36-56;p|M38 86h24v11H38z",
// friends, cats, school
icecream:"c|M28 48h44L50 98z;-|M36 48l20 32M64 48L44 80;p|o36 34 18;l|o64 34 18;w|o50 20 18;r|o50 4 5",
kite:"r|M50 4l28 34-28 38-28-38z;y|M50 4v72L22 38zM50 4l28 34H50z;-|M22 38h56M50 76c-12 8 12 14 0 23",
bracelet:"-|o50 52 34;r|o50 18 10;y|o80 36 10;b|o82 68 10;l|o50 86 10;p|o18 68 10;v|o20 36 10",
cat:"o|M22 98c-8-34 6-46 28-46s36 12 28 46z;-|M78 92c18 0 18-20 10-30;o|M22 54L20 14l20 14c6-2 14-2 20 0l20-14-2 40c-2 18-54 18-56 0z;!k|e38 46 3.500 5;!k|e62 46 3.500 5;p|M46 54h8l-4 5z;-|M34 56l-20-3M34 60l-19 5M66 56l20-3M66 60l19 5",
blackcat:"k|M22 98c-8-34 6-46 28-46s36 12 28 46z;-|M78 92c18 0 18-20 10-30;k|M22 54L20 14l20 14c6-2 14-2 20 0l20-14-2 40c-2 18-54 18-56 0z;!y|e38 46 5 6;!y|e62 46 5 6;!k|e38 46 1.800 5;!k|e62 46 1.800 5",
paw:"k|e50 66 24 20;k|e20 44 10 13;k|e40 24 10 14;k|e62 24 10 14;k|e81 44 10 13",
yarn:"p|o50 58 38;-|M18 40c20 4 40 18 50 50M30 26c22 6 42 24 52 50M14 66c16-14 40-22 70-24M24 84c14-20 34-32 62-36;-|M80 84c10 6 14 12 18 12",
fishbone:"-|M26 50h50M38 34v32M50 30v40M62 34v32;w|M4 50C10 34 24 34 28 50 24 66 10 66 4 50z;w|M76 50l18-16v32z;!k|o14 48 3",
apple:"r|M50 32c-20-16-42 0-38 28 4 26 22 42 38 32 16 10 34-6 38-32 4-28-18-44-38-28z;-|M50 32c0-10 2-18 8-24;l|M58 18c8-12 20-12 28-8-6 12-18 14-28 8z;!w|M22 52c0-8 4-13 10-15l1 6c-4 2-6 5-6 10z",
book:"b|M6 22c18-8 34-6 44 4 10-10 26-12 44-4v66c-18-8-34-6-44 4-10-10-26-12-44-4z;w|M12 24c14-5 28-2 38 6 10-8 24-11 38-6v56c-14-5-28-2-38 6-10-8-24-11-38-6z;-|M50 30v56M22 40c6-1 12 0 18 3M22 54c6-1 12 0 18 3M78 40c-6-1-12 0-18 3M78 54c-6-1-12 0-18 3",
pencils:"r|M24 48V14l8-12 8 12v34z;y|M42 48V10l8-10 8 10v38z;l|M60 48V18l8-12 8 12v30z;b|M16 46h68v52H16z;-|M16 60h68",
gradcap:"k|M50 14l46 22-46 22L4 36z;k|M24 48v24c14 12 38 12 52 0V48L50 60z;-|M90 38v28;y|o90 72 7",
// halloween
pumpkin:"o|M50 26c40-8 48 18 44 42-4 24-24 30-44 26-20 4-40-2-44-26-4-24 4-50 44-42z;-|M34 28c-10 20-10 44 0 65M66 28c10 20 10 44 0 65;g|M44 28C42 16 48 8 58 4l6 8c-6 4-8 8-8 16z;!k|M24 50l16-6-2 14zM76 50l-16-6 2 14zM24 68c16 6 36 6 52 0-6 18-20 20-26 20s-20-2-26-20z;!o|M44 73h8v6h-8z",
ghost:"w|M18 96V44C18 18 32 6 50 6s32 12 32 38v52l-11-10-10 10-11-10-11 10-10-10z;!k|e40 42 5 8;!k|e62 42 5 8;!k|e51 62 6 8",
bat:"k|M50 40l-6-12-4 12C28 26 14 24 2 34c10 2 12 12 12 20 8-8 16-4 20 4 4-4 12 0 16 10 4-10 12-14 16-10 4-8 12-12 20-4 0-8 2-18 12-20-12-10-26-8-38 6l-4-12z;!y|o46 46 2;!y|o54 46 2",
witchhat:"v|M52 2c10 4 14 14 6 14l18 56H26z;o|M29 60h43l4 12H26z;v|M2 72h96c-8 18-88 18-96 0z",
candy:"o|o50 50 22;w|M30 42L6 28l2 40 22-10zM70 42l24-14-2 40-22-10z;-|M38 34c8 8 8 24 0 32M54 28c10 12 10 32 0 44",
grave:"q|M20 96V40c0-20 14-32 30-32s30 12 30 32v56z;-|M50 24v26M40 34h20M32 64h36M36 76h28;g|M8 98c2-10 6-12 8-12s4 6 6 12c2-14 8-16 12 0zM68 98c4-12 8-12 10 0 4-14 10-12 14 0z",
// Philippines
sunph:"!y|M50 0l7 28 21-21-8 29 30 14-30 14 8 29-21-21-7 28-7-28-21 21 8-29L0 50l30-14-8-29 21 21z;y|o50 50 21",
sampaguita:"-|M50 98C50 80 48 70 50 56M50 84c10-2 18-8 22-16M50 78c-10-2-18-8-22-16;g|M72 68c12-2 20 4 24 12-12 4-22 0-24-12zM28 62C16 58 8 64 4 72c12 6 22 2 24-10z;w|M50 34c-14-18-10-32 0-32s14 14 0 32c22-10 34-2 32 8s-18 10-32-8c12 18 4 30-6 28s-10-16 6-28c-20 14-34 8-32-2s16-12 32 2z;y|o50 34 6",
parol:"r|M50 4l12 27 29 3-22 19 7 29-26-15-26 15 7-29L9 34l29-3z;y|M50 20l7 17 18 2-14 12 5 18-16-10-16 10 5-18-14-12 18-2z;-|o50 46 44;-|M22 78l-6 18M22 78l4 19M78 78l6 18M78 78l-4 19",
candle:"w|M36 40h28v58H36z;-|M50 40v-9;y|M50 4c9 12 10 20 0 26-10-6-9-14 0-26z;-|M36 56c8 6 8 14 0 18;-|M22 98h56",
palm:"-|M50 98C48 70 50 40 62 10;g|M54 60C36 58 20 46 12 30c20 0 38 10 42 30zM52 78C34 80 18 72 8 58c18-4 38 2 44 20zM56 42C44 34 36 20 36 6c14 6 24 20 20 36zM54 58c4-18 18-30 36-34-2 18-16 32-36 34zM52 76c6-16 20-26 38-26-4 16-20 28-38 26z",
quill:"w|M22 92C20 50 44 14 92 6 92 40 70 70 34 74z;-|M22 92C36 62 54 40 78 22M46 60l-4-16M58 46l-2-16;k|M10 90h36l4 8H6z",
ribbon:"y|M50 44C30 30 30 6 50 6s20 24 0 38zM50 44L24 94l-4-16-14-2 34-46zM50 44l26 50 4-16 14-2-34-46z",
glasses:"-|o28 50 19;-|o72 50 19;-|M47 46c2-4 4-4 6 0M9 46L2 38M91 46l7-8",
dove:"w|M8 40c14 2 22 8 28 16C34 30 46 12 72 8c-6 14-6 24-4 32 10-8 20-8 26 0l-10 6c0 22-18 38-42 36L20 94l8-20C16 68 8 56 8 40z;!k|o82 42 2.600;-|M94 40l5 1",
kubo:"n|M20 50h60v30H20z;c|M42 56h16v24H42z;u|M50 8L96 52H4z;-|M50 8L34 52M50 8l16 44;-|M26 80v18M74 80v18M44 80l-6 18M56 80l6 18M40 89h20",
jeepney:"q|M6 40h64v36H6z;r|M4 28h72v13H4z;b|M70 48h18l6 14v14H70z;w|M12 46h14v12H12zM30 46h14v12H30zM48 46h14v12H48z;y|M6 64h88v6H6z;k|o24 78 11;k|o76 78 11;w|o24 78 4;w|o76 78 4;-|M14 28v-8h50v8",
salakot:"u|M50 18c26 6 44 24 48 46C74 78 26 78 2 64 6 42 24 24 50 18z;y|o50 16 6;-|M50 22L26 70M50 22l24 48M14 46c24 10 48 10 72 0",
torch:"n|M42 52h16l-4 46h-8z;u|M34 42h32l-4 14H38z;o|M50 2c20 16 20 30 12 40H38C28 32 38 24 40 14c4 4 6 8 6 12 4-6 6-14 4-24z;!y|M50 22c8 8 8 14 5 20H45c-4-6 0-12 5-20z",
sheep:"w|M24 40c4-14 18-16 26-8 8-10 24-6 26 6 12 4 14 20 4 26-2 14-18 18-26 10-8 8-24 6-26-6-14-2-16-22-4-28z;k|M8 42c8-8 20-6 22 4 0 12-6 20-13 20S6 52 8 42z;!w|o15 50 2.500;!w|o23 50 2.500;-|M38 78v18M50 80v16M62 80v16M74 74v22",
// lights
diya:"y|M50 4c14 18 14 30 8 38H42c-6-8-6-20 8-38z;!o|M50 20c6 10 6 16 3 21h-6c-3-5-3-11 3-21z;n|M4 48c18 10 74 10 92 0-4 32-22 48-46 48S8 80 4 48z;-|M20 66c18 8 42 8 60 0;!y|o50 80 5;!y|o34 77 4;!y|o66 77 4",
rangoli:"p|M50 50c-16-22-10-46 0-46s16 24 0 46c22-16 46-10 46 0s-24 16-46 0c16 22 10 46 0 46s-16-24 0-46C28 66 4 60 4 50s24-16 46 0z;y|M50 50C36 40 24 24 30 20s20 10 20 30c10-14 26-26 30-20s-10 20-30 20c14 10 26 26 20 30S50 70 50 50C40 64 24 76 20 70s10-20 30-20z;w|o50 50 9",
marigold:"o|o50 50 40;y|o50 50 28;o|o50 50 15;-|M50 10v12M50 78v12M10 50h12M78 50h12M22 22l8 8M70 70l8 8M78 22l-8 8M30 70l-8 8",
fanous:"u|M40 14h20v8H40zM28 84h44v12H28z;u|M50 2l8 12H42z;y|M34 22h32l10 26-10 36H34L24 48z;-|M50 22v62M24 48h52M40 22l-4 26 6 36M60 22l4 26-6 36",
crescent:"y|M66 6C36 6 14 26 14 52s22 44 50 44c8 0 14-2 20-5C58 88 42 72 42 50S50 14 66 6z",
star:"y|M50 6l13 28 31 4-23 21 6 31-27-15-27 15 6-31L6 38l31-4z",
arch:"w|M10 98V46C10 24 34 18 50 2c16 16 40 22 40 44v52z;t|M24 98V54c0-14 16-18 26-28 10 10 26 14 26 28v44z;y|o50 60 6;-|M50 34v20",
dates:"w|M8 62h84c-4 22-18 34-42 34S12 84 8 62z;n|e30 52 9 14;n|e46 46 9 15;n|e62 48 9 14;n|e76 56 8 11;n|e20 60 8 9",
menorah:"-|M50 26v66M16 34c0 30 68 30 68 0M28 34c0 20 44 20 44 0M39 34c0 11 22 11 22 0;u|M32 90h36v8H32z;!y|e16 24 4 7;!y|e28 24 4 7;!y|e39 24 4 7;!y|e61 24 4 7;!y|e72 24 4 7;!y|e84 24 4 7;!y|e50 12 5 9",
dreidel:"n|M46 2h8v22h-8z;b|M20 24h60v36L50 96 20 60z;w|M34 34h32v18H34z;-|M42 48V38h16v10",
// christmas
xmastree:"n|M43 82h14v16H43z;g|M50 6L30 34h10L22 58h12L12 84h76L66 58h12L60 34h10z;y|M50 0l4 7 8 1-6 6 2 8-8-4-8 4 2-8-6-6 8-1z;!r|o44 44 4;!y|o58 56 4;!p|o38 68 4;!s|o64 76 4;!r|o50 76 4",
gift:"r|M14 44h72v52H14z;r|M8 28h84v18H8z;y|M42 28h16v68H42z;y|M50 28C34 28 24 18 30 10s18 2 20 18c2-16 14-26 20-18s-4 18-20 18z",
gift2:"b|M14 44h72v52H14z;b|M8 28h84v18H8z;w|M42 28h16v68H42z;w|M50 28C34 28 24 18 30 10s18 2 20 18c2-16 14-26 20-18s-4 18-20 18z",
santahat:"r|M16 72C18 34 42 8 66 12c18 4 24 20 20 34-6-8-10-10-14-8 4 10 10 22 12 34z;w|M6 70h88v20H6z;w|o86 50 11",
candycane:"w|M40 98V36c0-12 24-12 24 2v10h16V36C80-4 24-4 24 36v62z;!r|M24 50l16-10v12L24 62zM24 76l16-10v12L24 88zM30 14l14 14-5 8L24 26zM56 6l-2 20 8 4 8-18zM80 30H64l1 10 15 3z",
snowman:"w|o50 72 26;w|o50 32 19;k|M34 14h32v6H34zM39 2h22v12H39z;!k|o44 30 2.500;!k|o56 30 2.500;o|M50 35l16 4-16 3z;!k|o50 62 2.500;!k|o50 74 2.500;-|M25 64L8 50M75 64l17-14;r|M34 46h32v7H34z",
bauble:"r|o50 60 34;u|M42 18h16v10H42z;-|M50 18V4;!w|M26 52c2-8 7-13 13-15l2 6c-5 2-8 5-9 11z;-|M18 66c20 8 44 8 64 0",
// an ordinary day at the office
plant:"g|M50 62C42 40 20 34 8 38c4 20 24 30 42 24zM50 62C46 36 54 14 70 6c10 20 0 44-20 56zM52 62c8-14 24-20 40-16-4 16-22 24-40 16z;r|M26 60h48l-6 38H32z",
lamp:"r|M16 40L48 8l24 24-32 32c-8-2-20-10-24-24z;-|M60 20l24 34-20 36;k|M42 90h46v8H42z;!y|M18 48c4 8 10 14 18 17l-8 12L8 58z",
papers:"w|M16 24h62v72H16z;w|M24 14h62v72H24z;-|M34 30h42M34 42h42M34 54h28;r|M66 6h12v20l-6-6-6 6z",
stapler:"r|M6 62C40 40 70 38 94 52v14H6z;k|M4 80h92v14H4z;q|M10 66h60v14H10z",
sun:"y|o50 50 24;-|M50 6v10M50 84v10M6 50h10M84 50h10M19 19l7 7M74 74l7 7M81 19l-7 7M26 74l-7 7",
cloud:"w|M22 78C4 78 2 54 20 52c0-22 28-28 38-12 16-6 30 8 24 20 16 2 14 18 0 18z"
};
const cache={}, art=(n,o=0)=>cache[n+o]||(cache[n+o]=(A[n]||"").split(";").map(p=>{let[f,d]=p.split("|"),s=f[0]!=="!";if(!s)f=f.slice(1);const a=`fill="${f==="-"?"none":C[f]}"`+(s?"":' stroke="none"'),z=d.slice(1).trim().split(/ /);
 return d[0]==="o"?`<circle cx="${z[0]}" cy="${z[1]}" r="${z[2]}" ${a}/>`:d[0]==="e"?`<ellipse cx="${z[0]}" cy="${z[1]}" rx="${z[2]}" ry="${z[3]}" ${a}/>`:`<path d="${d}" ${a}/>`}).join(""));
const svg=(n,ink,w)=>`<svg viewBox="-3 -3 106 106" aria-hidden="true" stroke="${ink||"#17140f"}" stroke-width="${w||3.4}" stroke-linecap="round" stroke-linejoin="round" fill="none">${art(n)}</svg>`;

const dk=h=>{const n=parseInt(h.slice(1),16);return((n>>16)*.3+(n>>8&255)*.59+(n&255)*.11)<110},LINE=/^(menorah|blossom|glass|popper|sprout|kite|balloon|bauble|windmill|sampaguita|candle|parol|glasses|quill|palm)$/,pic=(n,o)=>svg(n,dk(o.c[0])&&LINE.test(n)?o.c[1]:0);
/* ---- the calendar. m-d = fixed; [..] = date by year; function = worked out. Each one runs five days: two before, the day, two after. ---- */
const Y=(s,o={})=>{s.split(" ").forEach((x,i)=>o[2027+i]=x);return o}, nth=(m,wd,n)=>y=>{const d=new Date(y,m-1,1);return new Date(y,m-1,1+(wd-d.getDay()+7)%7+(n-1)*7)};
const easter=y=>{const a=y%19,b=y/100|0,c=y%100,d=b>>2,e=b%4,g=(8*b+13)/25|0,h=(19*a+b-d-g+15)%30,i=c>>2,k=c%4,l=(32+2*e+2*i-h-k)%7,m=(a+11*h+22*l)/451|0,n=h+l-7*m+114;return new Date(y,(n/31|0)-1,n%31+1)};
// p: things on the ground [drawing, left %, size, small screens too]. j: dressed jar [drawing, x, y, size, turn] in a 400 box. s: in the sky [drawing, left %, top %, size]
const O=[
{id:"newyear",n:"New Year",d:"1-1",h:"Happy {y},",t:"Tap the jar for fireworks.",c:["#14204f","#fff6df","#0b1433","#ffd23f","#1d2f86","#dde3f8"],f:"spark",k:"fireworks",m:["glass","partyhat","balloon"],p:[["popper",3,92,1],["bottle",14,118],["glass",20,74,1],["balloon",47,150],["clock",53,104],["rocket",91,124,1]],j:[["partyhat",250,6,112,10]],s:[]},
{id:"lunar",n:"Lunar New Year",d:Y("2-6 1-26 2-13 2-3 1-23 2-11 1-31 2-19 2-8"),h:"Happy Lunar New Year,",t:"Tap the jar. Luck likes company.",c:["#b3181f","#fff1d6","#7d0f16","#ffcb3d","#a3141b","#fbd9cf"],f:"petal",cs:["#ff8fb0","#ffd23f","#fff1d6"],m:["lantern","packet","tangerine"],p:[["drum",4,104,1],["tangerine",16,62,1],["tangerine",20,50],["packet",46,92],["blossom",55,150],["blossom",90,130,1]],j:[["lantern",40,150,96,0],["lantern",264,150,96,0]],s:[["lantern",40,3,86],["lantern",93,6,70]]},
{id:"valentine",n:"Valentine's Day",d:"2-14",h:"Be mine,",t:"Tap the jar if you like somebody.",c:["#ffc2d0","#4a0d22","#f58ba6","#ff8aa6","#a31545","#ffdee5"],f:"heart",cs:["#e23d2e","#ff6f91","#fff"],m:["heart","letter","rose"],p:[["letter",4,86,1],["rose",15,120,1],["rose",19,104],["balloon",47,150],["pinkheart",56,84],["bouquet",90,116,1]],j:[["heart",140,196,120,-8]],s:[["pinkheart",41,9,54],["heart",94,12,46]]},
{id:"women",n:"International Women's Day",d:"3-8",h:"For every woman,",t:"Tap the jar for mimosa.",c:["#cdb9f5","#2a1452","#9c7fe0","#ffd95c","#4d2a9c","#e6dcfb"],f:"dot",cs:["#ffd23f","#ffe27a","#fff"],m:["mimosa","tulip","daisy"],p:[["mimosa",4,130,1],["tulip",15,96,1],["tulip2",20,84],["daisy",47,70],["mimosa",55,134],["bouquet",90,116,1]],j:[["mimosa",-6,-20,130,-24],["mimosa",286,-26,120,22]],s:[]},
{id:"patrick",n:"St. Patrick's Day",d:"3-17",h:"Lucky you,",t:"Tap the jar. One of these has four leaves.",c:["#bfe8a9","#0f3420","#4da65a","#a8e063","#17603a","#dcf1cc"],f:"clover",cs:["#2f9e5b","#1f6b46","#8fd67c"],m:["clover","greenhat","pot"],p:[["pot",4,104,1],["clover2",17,72,1],["clover",46,92],["clover2",55,110],["pot",90,96,1]],j:[["greenhat",230,2,140,12]],s:[["cloud",42,8,96]]},
{id:"holi",n:"Holi",d:Y("3-22 3-11 3-1 3-20 3-9 3-27 3-16 3-5 3-24"),h:"Happy Holi,",t:"Tap the jar and throw some colour.",c:["#fff3dc","#2b1140","#ff8a3c","#ff9fd0","#8a1f8f","#ffe3f0"],f:"powder",cs:["#ff4fa3","#35b6b4","#ffd23f","#8e6bea","#ff8a3c","#8fd67c"],m:["powder","splat","powder2"],p:[["powder",4,92,1],["watergun",16,82],["powder2",46,84],["powder",55,70],["marigold",61,46],["powder2",90,96,1]],j:[["splat",44,196,96,0],["splat",258,120,84,60]],s:[["splat",42,8,74],["splat",93,10,58]]},
{id:"goodfriday",n:"Good Friday",d:y=>{const e=easter(y);return new Date(y,e.getMonth(),e.getDate()-2)},h:"A quiet day,",t:"Tap the jar, softly.",c:["#5b4a78","#f6eefb","#42345a","#e3c9f5","#4b3a70","#e8dff4"],f:"petal",cs:["#e3c9f5","#fff"],m:["candle","palm","daisy"],p:[["candle",4,92,1],["palm",14,126,1],["candle",47,108],["palm",55,140],["candle",91,96,1]],j:[["palm",240,-6,116,12]],s:[["cloud",42,8,96]]},
{id:"valor",n:"Day of Valor",d:"4-9",h:"For the brave,",t:"Tap the jar for the ones who stood up.",c:["#c9dff2","#14283d","#7fa26a","#ffd23f","#1f4f86","#dbe8f6"],f:"star",cs:["#ffd23f","#e23d2e","#fff"],m:["torch","sunph","sampaguita"],p:[["torch",4,112,1],["sampaguita",15,98,1],["palm",47,140],["torch",56,112],["sampaguita",90,112,1]],j:[["torch",238,-8,116,8]],s:[["sunph",41,6,96],["cloud",92,14,84]]},
{id:"adha",n:"Eid al-Adha",d:Y("5-17 5-5 4-24 4-13 4-2 3-22 3-11 3-1 2-18"),h:"Eid Mubarak,",t:"Tap the jar and share what you have.",c:["#dcc48f","#2c2108","#b8965a","#ffe08a","#6b4e12","#f6e8c8"],f:"star",cs:["#fffdf7","#8a6416"],m:["sheep","crescent","fanous"],p:[["sheep",3,104,1],["dates",16,72,1],["arch",46,132],["sheep",55,88],["palm",90,140,1]],j:[["fanous",42,146,92,0],["fanous",266,146,92,0]],s:[["crescent",42,8,80],["star",93,10,38]]},
{id:"independence",n:"Philippine Independence Day",d:"6-12",h:"Mabuhay,",t:"Tap the jar for fireworks.",c:["#1f4fb0","#fff8e0","#a81c2b","#ffd23f","#17408f","#dbe5fb"],f:"star",k:"fireworks",cs:["#ffd23f","#ff6b6b","#fff"],m:["sunph","sampaguita","jeepney"],p:[["jeepney",3,120,1],["sampaguita",16,96,1],["kubo",46,142],["sampaguita",56,104],["jeepney",89,112,1]],j:[["salakot",228,4,144,8]],s:[["sunph",41,6,104],["star",35,14,28],["star",49,24,28],["star",93,8,34]]},
{id:"ninoy",n:"Ninoy Aquino Day",d:"8-21",h:"Remember, always,",t:"Tap the jar for yellow confetti.",c:["#ffd84a","#2c2306","#e0ab18","#ffb02e","#6e4f00","#fff0b5"],f:"confetti",cs:["#fff6c9","#c98f00","#fffdf7"],m:["ribbon","dove","glasses"],p:[["ribbon",4,96,1],["sampaguita",15,98,1],["ribbon",47,112],["glasses",55,84],["ribbon",91,100,1]],j:[["ribbon",140,184,120,0]],s:[["dove",49,8,92],["dove",92,14,66]]},
{id:"heroes",n:"National Heroes Day",d:y=>{const e=new Date(y,8,0);return new Date(y,7,e.getDate()-(e.getDay()+6)%7)},h:"Thank you, heroes,",t:"Tap the jar for every name we never learned.",c:["#b8202f","#fff4dc","#7c1420","#ffd23f","#8f1826","#fbdad4"],f:"star",cs:["#ffd23f","#fff4dc"],m:["sunph","torch","sampaguita"],p:[["sampaguita",4,108,1],["torch",15,102,1],["kubo",46,134],["sampaguita",56,110],["torch",91,114,1]],j:[["salakot",228,4,144,8]],s:[["sunph",50,7,92],["star",93,10,38]]},
{id:"undas",n:"All Saints' Day",d:"11-1",h:"Light a candle,",t:"Tap the jar and say a name.",c:["#2a2350","#ffeecb","#171235","#ffc65c","#3a2f75","#dfd9f4"],f:"spark",k:"sparkler",cs:["#ffc65c","#ffeecb"],m:["candle","marigold","daisy"],p:[["candle",3,88,1],["candle",9,68,1],["marigold",18,50],["grave",46,112],["candle",55,84],["sampaguita",90,110,1]],j:[["candle",42,8,100,0],["candle",258,8,100,0]],s:[["crescent",42,8,72],["star",93,10,34]]},
{id:"bonifacio",n:"Bonifacio Day",d:"11-30",h:"Be bold,",t:"Tap the jar. Start something.",c:["#c23a1e","#fff0d8","#7f2310","#ffc93c","#8c2a12","#fbdccd"],f:"spark",k:"sparkler",cs:["#ffc93c","#ffe9b0","#ff8a3c"],m:["torch","salakot","sunph"],p:[["torch",4,112,1],["salakot",14,84,1],["kubo",46,138],["torch",56,106],["torch",91,116,1]],j:[["salakot",228,4,144,8]],s:[["sunph",41,7,96]]},
{id:"immaculate",n:"Immaculate Conception",d:"12-8",h:"Full of grace,",t:"Tap the jar for white petals.",c:["#a9cdf2","#12304f","#6f9fd0","#fff0a8","#1f5590","#dbeafa"],f:"petal",cs:["#fff","#fff0a8"],m:["daisy","candle","star"],p:[["candle",4,92,1],["sampaguita",14,104,1],["tulip2",47,110],["candle",56,88],["sampaguita",90,116,1]],j:[["sampaguita",240,0,112,6]],s:[["star",42,9,44],["cloud",92,8,92]]},
{id:"rizal",n:"Rizal Day",d:"12-30",h:"Write it down,",t:"Tap the jar. Words can do a lot.",c:["#4a3322","#fbeed2","#2c1c10","#f0c14b","#5a3a1e","#f1e0c4"],f:"leaf",cs:["#f0c14b","#fbeed2"],m:["quill","book","sampaguita"],p:[["book",3,104,1],["quill",15,96,1],["sampaguita",47,116],["book",55,84],["quill",90,110,1]],j:[["quill",236,-6,122,4]],s:[["sunph",41,7,86]]},
{id:"easter",n:"Easter",d:easter,h:"Happy Easter,",t:"Tap the jar. Mind the eggs.",c:["#bfe3f7","#16324a","#8fd67c","#ffe27a","#2b6a8f","#dcf0fb"],f:"petal",cs:["#ff8fb0","#fff","#ffe27a"],m:["egg","bunny","chick"],p:[["egg",4,70,1],["egg2",11,60,1],["chick",18,70],["tulip",47,98],["bunny",54,122],["egg2",89,72,1],["egg",94,58,1]],j:[["bunny",140,206,124,0]],s:[["cloud",42,8,104],["cloud",92,14,80]]},
{id:"eid",n:"Eid al-Fitr",d:Y("3-10 2-26 2-14 2-5 1-24 1-14 1-3 12-12 12-1"),h:"Eid Mubarak,",t:"Tap the jar to light the stars.",c:["#0f4a45","#fdf3d9","#0a322f","#f2cf63","#0f5a52","#d5ebe2"],f:"star",cs:["#ffd23f","#fdf3d9","#f2cf63"],m:["fanous","crescent","star"],p:[["fanous",4,110,1],["dates",15,78,1],["arch",46,132],["fanous",56,92],["arch",89,140,1]],j:[["fanous",42,146,92,0],["fanous",266,146,92,0]],s:[["crescent",41,7,92],["star",93,10,40],["star",36,20,26]]},
{id:"earth",n:"Earth Day",d:"4-22",h:"One planet,",t:"Tap the jar and plant something.",c:["#a6dcf5","#10324a","#57ad5b","#b5e36b","#1c6b3c","#dbf0d3"],f:"leaf",cs:["#2f9e5b","#8fd67c","#1f6b46"],m:["globe","sprout","tree"],p:[["tree",3,140,1],["sprout",15,70,1],["tree",46,120],["windmill",55,160],["tree",90,144,1]],j:[["globe",140,190,120,0]],s:[["cloud",41,8,110],["sun",92,5,90]]},
{id:"labour",n:"International Workers' Day",d:"5-1",h:"Take the day off,",t:"Tap the jar. It gets a break too.",c:["#ffc44d","#2a1c05","#d98a1f","#ffe27a","#8a4a0c","#ffe7b6"],f:"confetti",cs:["#e23d2e","#17140f","#fffdf7","#3f7be0"],m:["hardhat","hammer","wrench"],p:[["cone",4,92,1],["hammer",15,96,1],["wrench",20,90],["cone",47,76],["mug",55,88],["cone",91,88,1]],j:[["hardhat",228,-2,144,10]],s:[["cloud",42,8,96]]},
{id:"mother",n:"Mother's Day",d:nth(5,0,2),h:"Call your mother,",t:"Tap the jar. She likes flowers.",c:["#ffd9c7","#5a1c26","#f2a68c","#ff9f86","#a03a4a","#ffe2d4"],f:"petal",cs:["#ff8fb0","#e23d2e","#fff"],m:["bouquet","mug","daisy"],p:[["mug",4,88,1],["tulip",15,98,1],["tulip2",20,86],["bouquet",47,124],["letter",56,82],["bouquet",90,120,1]],j:[["bouquet",130,168,140,0]],s:[["pinkheart",42,10,46]]},
{id:"father",n:"Father's Day",d:nth(6,0,3),h:"Thanks, Dad,",t:"Tap the jar. Do not tell him it was you.",c:["#b9d3ea","#14283d","#6b8fb3","#ffcf70","#1f456b","#d9e7f4"],f:"star",cs:["#ffd23f","#fff","#e23d2e"],m:["tie","moustache","trophy"],p:[["trophy",4,110,1],["mug",16,80,1],["hammer",47,98],["wrench",53,88],["trophy",91,104,1]],j:[["moustache",130,176,140,0],["tie",266,150,96,6]],s:[["cloud",42,8,100],["cloud",92,16,72]]},
{id:"ocean",n:"World Oceans Day",d:"6-8",h:"Come on in,",t:"Tap the jar for bubbles.",c:["#7fd0e6","#06303f","#e9cf95","#8fe3e0","#0c5570","#cfeef3"],f:"bubble",up:1,cs:["#fff"],m:["fish","shell","crab"],p:[["coral",3,116,1],["shell",14,58,1],["crab",20,80],["coral",47,130],["shell",56,60],["coral",91,110,1]],j:[["coral",-8,206,110,-6],["crab",256,8,92,6]],s:[["fish",40,12,74],["fish2",92,8,60],["fish",50,34,44]]},
{id:"friend",n:"International Day of Friendship",d:"7-30",h:"Better together,",t:"Tap the jar and send this to a friend.",c:["#ffe08a","#3a2408","#f2b05e","#ffb02e","#a8430f","#ffeeb8"],f:"confetti",cs:["#e23d2e","#3f7be0","#2f9e5b","#ff8fb0"],m:["bracelet","icecream","kite"],p:[["icecream",4,96,1],["bracelet",15,72,1],["icecream",47,110],["letter",55,82],["icecream",91,100,1]],j:[["letter",142,186,116,-7]],s:[["kite",41,5,130],["cloud",92,8,90]]},
{id:"cat",n:"International Cat Day",d:"8-8",h:"Purrfect,",t:"Tap the jar. The cat will do it anyway.",c:["#f7cfa8","#3b1f0e","#d99a66","#ffb05c","#6b3417","#fbe0c4"],f:"paw",cs:["#6b3417","#17140f","#fffdf7"],m:["cat","paw","yarn"],p:[["cat",3,116,1],["yarn",15,60,1],["fishbone",20,60],["blackcat",47,124],["yarn",56,70],["cat",90,112,1]],j:[["blackcat",214,-34,152,4]],s:[]},
{id:"moonfest",n:"Mid-Autumn Festival",d:Y("9-15 10-3 9-22 9-12 10-1 9-19 9-8 9-27 9-16"),h:"Look up,",t:"Tap the jar. Everybody sees the same moon.",c:["#22265c","#fdf0cf","#151843","#ffd77a","#2c3180","#dcdff7"],f:"star",cs:["#ffd77a","#fff"],m:["mooncake","rabbit","lantern"],p:[["rabbit",4,104,1],["mooncake",15,66,1],["rabbit",47,112],["mooncake",55,76],["blossom",89,140,1]],j:[["lantern",40,150,96,0],["rabbit",236,-30,130,6]],s:[["fullmoon",38,6,150],["lantern",93,5,80]]},
{id:"teacher",n:"World Teachers' Day",d:"10-5",h:"Thank a teacher,",t:"Tap the jar. No running in the corridor.",c:["#2f5a48","#f6f1dd","#a9743f","#ffd98a","#24503f","#dbebde"],f:"star",cs:["#ffd23f","#fff"],m:["apple","book","pencils"],p:[["book",3,100,1],["apple",15,66,1],["pencils",47,110],["book",55,86],["pencils",91,104,1]],j:[["gradcap",226,2,140,10]],s:[]},
{id:"halloween",n:"Halloween",d:"10-31",h:"Boo,",t:"Tap the jar, if you dare.",c:["#3a1d5c","#ffe9c9","#1f0f36","#ff9f3f","#4b2378","#e9d9f7"],f:"bat",cs:["#17140f","#ff8a3c"],m:["pumpkin","ghost","bat"],p:[["pumpkin",3,104,1],["candy",16,56,1],["grave",47,108],["pumpkin",55,84],["ghost",91,112,1]],j:[["witchhat",226,-16,156,8],["pumpkin",138,196,124,0]],s:[["fullmoon",39,6,120],["bat",47,8,60],["bat",93,8,70]]},
{id:"diwali",n:"Diwali",d:Y("10-29 10-17 11-5 10-26 11-14 11-2 10-22 11-10 10-30"),h:"Happy Diwali,",t:"Tap the jar to light it up.",c:["#5a1048","#fff0d2","#380a2e","#ffbf47","#74185c","#f8d8ea"],f:"spark",k:"sparkler",cs:["#ffbf47","#ffd23f","#ff8a3c"],m:["diya","rangoli","marigold"],p:[["diya",3,80,1],["diya",12,66,1],["marigold",20,48],["rangoli",46,96],["diya",55,80],["diya",89,84,1]],j:[["diya",50,302,72,0],["diya",278,302,72,0]],s:[["marigold",41,4,40],["marigold",45,8,40],["marigold",93,5,46]]},
{id:"christmas",n:"Christmas",d:"12-25",h:"Merry Christmas,",t:"Tap the jar for snow.",c:["#12513a","#fff5e2","#f4f8fb","#ff9d8f","#a81f2b","#d8eee0"],f:"flake",cs:["#fff"],m:["xmastree","gift","candycane"],p:[["gift",3,86,1],["gift2",12,64,1],["candycane",20,84],["xmastree",46,168],["snowman",56,120],["xmastree",89,160,1]],j:[["santahat",226,-20,146,12]],s:[["parol",47,4,112],["parol",92,6,84]]},
{id:"hanukkah",n:"Hanukkah",d:Y("12-25 12-13 12-2 12-21 12-10 11-28 12-17 12-7 12-26"),h:"Happy Hanukkah,",t:"Tap the jar. Another light, every night.",c:["#173a7a","#f2f6ff","#0e2654","#a9cdf7","#1b4590","#d8e5f8"],f:"star",cs:["#ffd23f","#a9cdf7","#fff"],m:["menorah","dreidel","star"],p:[["dreidel",4,80,1],["gift2",14,80,1],["menorah",46,140],["dreidel",57,64],["gift2",90,96,1]],j:[["dreidel",142,186,116,-10]],s:[["star",42,8,40],["star",93,10,50]]}
];
const night=()=>{try{const v=localStorage.getItem("ui-home-theme");if(v)return v==="dark"}catch(e){}return document.documentElement.dataset.theme==="dark"};
const day=()=>{const k=night();return{id:"day",n:"No occasion today",h:"Small tools,",t:"Tap the jar to shake it. Tap a dot to open a tool.",c:k?["#1d1b17","#f1e9d8","#2c2923","#ffd23f","#2438c9","#f1ebdd"]:["#f1ebdd","#17140f","#e2d5b6","#ffd23f","#2438c9","#f1ebdd"],f:"dot",cs:["#ffd23f","#e23d2e","#3f7be0","#2f9e5b"],m:[],p:[["plant",3,116,1],["mug",15,72,1],["papers",47,100],["stapler",55,60],["lamp",90,130,1]],j:[],s:[]}};

const D0=d=>new Date(d.getFullYear(),d.getMonth(),d.getDate()), gap=(a,b)=>Math.round((D0(a)-D0(b))/864e5);
const on=(o,y)=>{const d=typeof o.d==="function"?o.d(y):typeof o.d==="object"?o.d[y]:o.d;if(!d)return null;if(d instanceof Date)return d;const[m,k]=d.split("-");return new Date(y,m-1,+k)};
const near=now=>{let b=null;for(const o of O)for(const y of[now.getFullYear()-1,now.getFullYear(),now.getFullYear()+1]){const d=on(o,y);if(!d)continue;const g=Math.abs(gap(d,now));if(g<3&&(!b||g<b.g))b={o,d,g}}return b};
const list=now=>{const a=[];for(const o of O)for(const y of[now.getFullYear(),now.getFullYear()+1,now.getFullYear()+2]){const d=on(o,y);if(d&&gap(d,now)>=-2){a.push({o,d});break}}return a.sort((x,y)=>x.d-y.d)};
const local=/^(file:|about:)/.test(location.protocol)||/^(localhost|127\.0\.0\.1)$/.test(location.hostname);let now=new Date();if(local)try{const q=/[?&]day=(\d{4})-(\d\d)-(\d\d)/.exec(location.search);if(q)now=new Date(+q[1],q[2]-1,+q[3],now.getHours(),now.getMinutes(),now.getSeconds())}catch(e){}
const PR={dot:"M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z",spark:"M12 1l2.500 8.500L23 12l-8.500 2.500L12 23l-2.500-8.500L1 12l8.500-2.500z",petal:"M12 2c8 5 8 13 0 20C4 15 4 7 12 2z",heart:"M12 21C1 13 2 4 7.500 4 10 4 12 7 12 7s2-3 4.500-3C22 4 23 13 12 21z",star:"M12 2l3 6.500 7 .8-5.200 4.800 1.400 7L12 17.600 5.800 21.100l1.400-7L2 9.300l7-.8z",leaf:"M3 21C2 8 10 2 22 2c0 12-6 20-19 19z",confetti:"M7 3h10v18H7z",clover:"M12 12C4 12 3 5 7 4s5 4 5 8c0-4 1-9 5-8s3 8-5 8c5 0 9 4 7 7s-7 0-7-7c0 7-5 10-7 7s2-7 7-7z",bat:"M12 9l-2-3-1 3C6 5 3 5 0 8c4 1 4 4 4 6 3-2 6-1 8 3 2-4 5-5 8-3 0-2 0-5 4-6-3-3-6-3-9 1l-1-3z",paw:"M12 12c4 0 7 4 6 7-1 4-11 4-12 0-1-3 2-7 6-7zM4 8a2.200 3 0 1 0 .1 0zM9 3a2.200 3.200 0 1 0 .1 0zM15 3a2.200 3.200 0 1 0 .1 0zM20 8a2.200 3 0 1 0 .1 0z",flake:"M11 1h2v22h-2zM1.900 5.600l1-1.700 19 11-1 1.700zM20.900 3.900l1 1.700-19 11-1-1.700z"};
const paint=o=>{const r=document.documentElement,c=o.c;["--ob","--oi","--og","--hi","--cb"].forEach((k,i)=>r.style.setProperty(k,c[i]));if(o.id==="day")r.style.removeProperty("--op");else r.style.setProperty("--op",c[5]);r.dataset.occ=o.id;const th=o.id==="day"&&night()?"dark":"light";if(r.dataset.theme!==th)r.dataset.theme=th; /* the lamp works on ordinary days only: an occasion has its own light */
 // the paper of the whole page: a faint print of the occasion
 const w=PR[o.f]||PR.dot,t=(x,y,z,a)=>`<path transform='translate(${x} ${y}) rotate(${a}) scale(${z}) translate(-12 -12)' d='${w}'/>`;r.style.setProperty("--pr",o.id==="day"?"none":`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='260' height='260' fill='${c[4]}' fill-opacity='.075'>${t(48,52,1.5,-14)}${t(178,28,.9,20)}${t(118,140,1.15,34)}${t(226,168,1.6,-8)}${t(40,214,1,12)}</svg>`)}")`)};
const hit=near(now),today=hit?hit.o:day();paint(today);
return{SH:PR,local,pic,dk,O,day,near,list,gap,svg,art,paint,today,date:hit&&hit.d,off:now-new Date(),names:Object.keys(A)}})();
