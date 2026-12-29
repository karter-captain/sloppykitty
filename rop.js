const FR_FW = (typeof impl !== 'undefined' && 'firmware' in impl) ? String(impl.firmware) : '14.22';
const FR_IS_1400 = FR_FW === '14.00' || FR_FW === '14.10';
const FR_IS_1440 = FR_FW === '14.40' || FR_FW === '14.42';
// 14.40/14.42: larger keep window and cycle budget so the CSSFontFaceSet has more bucket slots before the no-observer abort.
const FR_MAX_CYCLES = FR_IS_1440 ? 320 : 256;
const FR_SPRAY_KEEP = FR_IS_1440 ? 12 : 8;
const FR_V_RVA = FR_IS_1440 ? 0x03198de8 : FR_IS_1400 ? 0x03180c10 : 0x071a08f0;
