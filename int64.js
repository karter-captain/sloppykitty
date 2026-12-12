/* int64.js - from afterglow-web / raw13g lineage */
function int64(low, hi) {
  this.low = (low >>> 0);
  this.hi = (hi >>> 0);
}
int64.prototype.add32inplace = function (val) {
  var new_lo = (((this.low >>> 0) + (val >>> 0)) & 0xFFFFFFFF) >>> 0;
  var new_hi = (this.hi >>> 0);
  if (new_lo < this.low) new_hi++;
  this.hi = new_hi;
  this.low = new_lo;
};
int64.prototype.add32 = function (val) {
  var ret = new int64(this.low, this.hi);
  ret.add32inplace(val);
  return ret;
};
int64.prototype.sub32 = function (val) {
  var ret = new int64(this.low, this.hi);
  ret.sub32inplace(val);
  return ret;
};
int64.prototype.sub32inplace = function (val) {
  var new_lo = (((this.low >>> 0) - (val >>> 0)) & 0xFFFFFFFF) >>> 0;
  var new_hi = (this.hi >>> 0);
  if (new_lo > (this.low >>> 0)) new_hi--;
  this.hi = new_hi;
  this.low = new_lo;
};
int64.prototype.and32 = function (val) {
  var ret = new int64(this.low & val, this.hi);
  return ret;
};
int64.prototype.and64 = function (vallo, valhi) {
  var ret = new int64(this.low & vallo, this.hi & valhi);
  return ret;
};
int64.prototype.toString = function (val) {
  val = typeof val === "number" ? val : 16;
  var lo_str = (this.low >>> 0).toString(val);
  var hi_str = (this.hi >>> 0).toString(val);
  if (this.hi === 0) return lo_str;
  while (lo_str.length < (val === 16 ? 8 : 0)) lo_str = "0" + lo_str;
  return hi_str + lo_str;
};
int64.prototype.toPacked = function () {
  return { hi: this.hi, low: this.low };
};
int64.prototype.setPacked = function (pck) {
  this.hi = pck.hi;
  this.low = pck.low;
  return this;
};
int64.prototype.add64 = function (val) {
  var new_lo = (((this.low >>> 0) + (val.low >>> 0)) & 0xFFFFFFFF) >>> 0;
  var new_hi = (this.hi >>> 0) + (val.hi >>> 0);
  if (new_lo < this.low) new_hi++;
  return new int64(new_lo, new_hi);
};
int64.prototype.sub64 = function (val) {
  var new_lo = (((this.low >>> 0) - (val.low >>> 0)) & 0xFFFFFFFF) >>> 0;
  var new_hi = (this.hi >>> 0) - (val.hi >>> 0);
  if (new_lo > (this.low >>> 0)) new_hi--;
  return new int64(new_lo, new_hi);
};

// Export for ES modules (mem.js, afterglow.js, jb.js import it by name).
export { int64 };
