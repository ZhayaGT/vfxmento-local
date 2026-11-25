var e = 1e3, t = 1001, n = 1002, r = 1003, i = 1006, a = 1008, o = 1015, s = 1016, c = 1023, l = 1028, u = 1030, d = 2300, f = 2301, p = 2302, m = 2400, h = 2401, g = 2402, _ = "srgb", v = "srgb-linear", y = "linear", b = 2e3, x = class {
	addEventListener(e, t) {
		this._listeners === void 0 && (this._listeners = {});
		let n = this._listeners;
		n[e] === void 0 && (n[e] = []), n[e].indexOf(t) === -1 && n[e].push(t);
	}
	hasEventListener(e, t) {
		let n = this._listeners;
		return n !== void 0 && n[e] !== void 0 && n[e].indexOf(t) !== -1;
	}
	removeEventListener(e, t) {
		let n = this._listeners;
		if (n === void 0) return;
		let r = n[e];
		if (r !== void 0) {
			let e = r.indexOf(t);
			e !== -1 && r.splice(e, 1);
		}
	}
	dispatchEvent(e) {
		let t = this._listeners;
		if (t === void 0) return;
		let n = t[e.type];
		if (n !== void 0) {
			e.target = this;
			let t = n.slice(0);
			for (let n = 0, r = t.length; n < r; n++) t[n].call(this, e);
			e.target = null;
		}
	}
}, S = /* @__PURE__ */ "00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff".split(".");
function C() {
	let e = Math.random() * 4294967295 | 0, t = Math.random() * 4294967295 | 0, n = Math.random() * 4294967295 | 0, r = Math.random() * 4294967295 | 0;
	return (S[e & 255] + S[e >> 8 & 255] + S[e >> 16 & 255] + S[e >> 24 & 255] + "-" + S[t & 255] + S[t >> 8 & 255] + "-" + S[t >> 16 & 15 | 64] + S[t >> 24 & 255] + "-" + S[n & 63 | 128] + S[n >> 8 & 255] + "-" + S[n >> 16 & 255] + S[n >> 24 & 255] + S[r & 255] + S[r >> 8 & 255] + S[r >> 16 & 255] + S[r >> 24 & 255]).toLowerCase();
}
function w(e, t, n) {
	return Math.max(t, Math.min(n, e));
}
function T(e, t) {
	return (e % t + t) % t;
}
function E(e, t, n) {
	return (1 - n) * e + n * t;
}
var D = class e {
	constructor(t = 0, n = 0) {
		e.prototype.isVector2 = !0, this.x = t, this.y = n;
	}
	get width() {
		return this.x;
	}
	set width(e) {
		this.x = e;
	}
	get height() {
		return this.y;
	}
	set height(e) {
		this.y = e;
	}
	set(e, t) {
		return this.x = e, this.y = t, this;
	}
	setScalar(e) {
		return this.x = e, this.y = e, this;
	}
	setX(e) {
		return this.x = e, this;
	}
	setY(e) {
		return this.y = e, this;
	}
	setComponent(e, t) {
		switch (e) {
			case 0:
				this.x = t;
				break;
			case 1:
				this.y = t;
				break;
			default: throw Error("index is out of range: " + e);
		}
		return this;
	}
	getComponent(e) {
		switch (e) {
			case 0: return this.x;
			case 1: return this.y;
			default: throw Error("index is out of range: " + e);
		}
	}
	clone() {
		return new this.constructor(this.x, this.y);
	}
	copy(e) {
		return this.x = e.x, this.y = e.y, this;
	}
	add(e) {
		return this.x += e.x, this.y += e.y, this;
	}
	addScalar(e) {
		return this.x += e, this.y += e, this;
	}
	addVectors(e, t) {
		return this.x = e.x + t.x, this.y = e.y + t.y, this;
	}
	addScaledVector(e, t) {
		return this.x += e.x * t, this.y += e.y * t, this;
	}
	sub(e) {
		return this.x -= e.x, this.y -= e.y, this;
	}
	subScalar(e) {
		return this.x -= e, this.y -= e, this;
	}
	subVectors(e, t) {
		return this.x = e.x - t.x, this.y = e.y - t.y, this;
	}
	multiply(e) {
		return this.x *= e.x, this.y *= e.y, this;
	}
	multiplyScalar(e) {
		return this.x *= e, this.y *= e, this;
	}
	divide(e) {
		return this.x /= e.x, this.y /= e.y, this;
	}
	divideScalar(e) {
		return this.multiplyScalar(1 / e);
	}
	applyMatrix3(e) {
		let t = this.x, n = this.y, r = e.elements;
		return this.x = r[0] * t + r[3] * n + r[6], this.y = r[1] * t + r[4] * n + r[7], this;
	}
	min(e) {
		return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this;
	}
	max(e) {
		return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this;
	}
	clamp(e, t) {
		return this.x = w(this.x, e.x, t.x), this.y = w(this.y, e.y, t.y), this;
	}
	clampScalar(e, t) {
		return this.x = w(this.x, e, t), this.y = w(this.y, e, t), this;
	}
	clampLength(e, t) {
		let n = this.length();
		return this.divideScalar(n || 1).multiplyScalar(w(n, e, t));
	}
	floor() {
		return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this;
	}
	ceil() {
		return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this;
	}
	round() {
		return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
	}
	roundToZero() {
		return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this;
	}
	negate() {
		return this.x = -this.x, this.y = -this.y, this;
	}
	dot(e) {
		return this.x * e.x + this.y * e.y;
	}
	cross(e) {
		return this.x * e.y - this.y * e.x;
	}
	lengthSq() {
		return this.x * this.x + this.y * this.y;
	}
	length() {
		return Math.sqrt(this.x * this.x + this.y * this.y);
	}
	manhattanLength() {
		return Math.abs(this.x) + Math.abs(this.y);
	}
	normalize() {
		return this.divideScalar(this.length() || 1);
	}
	angle() {
		return Math.atan2(-this.y, -this.x) + Math.PI;
	}
	angleTo(e) {
		let t = Math.sqrt(this.lengthSq() * e.lengthSq());
		if (t === 0) return Math.PI / 2;
		let n = this.dot(e) / t;
		return Math.acos(w(n, -1, 1));
	}
	distanceTo(e) {
		return Math.sqrt(this.distanceToSquared(e));
	}
	distanceToSquared(e) {
		let t = this.x - e.x, n = this.y - e.y;
		return t * t + n * n;
	}
	manhattanDistanceTo(e) {
		return Math.abs(this.x - e.x) + Math.abs(this.y - e.y);
	}
	setLength(e) {
		return this.normalize().multiplyScalar(e);
	}
	lerp(e, t) {
		return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this;
	}
	lerpVectors(e, t, n) {
		return this.x = e.x + (t.x - e.x) * n, this.y = e.y + (t.y - e.y) * n, this;
	}
	equals(e) {
		return e.x === this.x && e.y === this.y;
	}
	fromArray(e, t = 0) {
		return this.x = e[t], this.y = e[t + 1], this;
	}
	toArray(e = [], t = 0) {
		return e[t] = this.x, e[t + 1] = this.y, e;
	}
	fromBufferAttribute(e, t) {
		return this.x = e.getX(t), this.y = e.getY(t), this;
	}
	rotateAround(e, t) {
		let n = Math.cos(t), r = Math.sin(t), i = this.x - e.x, a = this.y - e.y;
		return this.x = i * n - a * r + e.x, this.y = i * r + a * n + e.y, this;
	}
	random() {
		return this.x = Math.random(), this.y = Math.random(), this;
	}
	*[Symbol.iterator]() {
		yield this.x, yield this.y;
	}
}, O = class {
	constructor(e = 0, t = 0, n = 0, r = 1) {
		this.isQuaternion = !0, this._x = e, this._y = t, this._z = n, this._w = r;
	}
	static slerpFlat(e, t, n, r, i, a, o) {
		let s = n[r + 0], c = n[r + 1], l = n[r + 2], u = n[r + 3], d = i[a + 0], f = i[a + 1], p = i[a + 2], m = i[a + 3];
		if (o === 0) e[t + 0] = s, e[t + 1] = c, e[t + 2] = l, e[t + 3] = u;
		else if (o === 1) e[t + 0] = d, e[t + 1] = f, e[t + 2] = p, e[t + 3] = m;
		else {
			if (u !== m || s !== d || c !== f || l !== p) {
				let e = 1 - o, t = s * d + c * f + l * p + u * m, n = t >= 0 ? 1 : -1, r = 1 - t * t;
				if (r > 2 ** -52) {
					let i = Math.sqrt(r), a = Math.atan2(i, t * n);
					e = Math.sin(e * a) / i, o = Math.sin(o * a) / i;
				}
				let i = o * n;
				if (s = s * e + d * i, c = c * e + f * i, l = l * e + p * i, u = u * e + m * i, e === 1 - o) {
					let e = 1 / Math.sqrt(s * s + c * c + l * l + u * u);
					s *= e, c *= e, l *= e, u *= e;
				}
			}
			e[t] = s, e[t + 1] = c, e[t + 2] = l, e[t + 3] = u;
		}
	}
	static multiplyQuaternionsFlat(e, t, n, r, i, a) {
		let o = n[r], s = n[r + 1], c = n[r + 2], l = n[r + 3], u = i[a], d = i[a + 1], f = i[a + 2], p = i[a + 3];
		return e[t] = o * p + l * u + s * f - c * d, e[t + 1] = s * p + l * d + c * u - o * f, e[t + 2] = c * p + l * f + o * d - s * u, e[t + 3] = l * p - o * u - s * d - c * f, e;
	}
	get x() {
		return this._x;
	}
	set x(e) {
		this._x = e, this._onChangeCallback();
	}
	get y() {
		return this._y;
	}
	set y(e) {
		this._y = e, this._onChangeCallback();
	}
	get z() {
		return this._z;
	}
	set z(e) {
		this._z = e, this._onChangeCallback();
	}
	get w() {
		return this._w;
	}
	set w(e) {
		this._w = e, this._onChangeCallback();
	}
	set(e, t, n, r) {
		return this._x = e, this._y = t, this._z = n, this._w = r, this._onChangeCallback(), this;
	}
	clone() {
		return new this.constructor(this._x, this._y, this._z, this._w);
	}
	copy(e) {
		return this._x = e.x, this._y = e.y, this._z = e.z, this._w = e.w, this._onChangeCallback(), this;
	}
	setFromEuler(e, t = !0) {
		let n = e._x, r = e._y, i = e._z, a = e._order, o = Math.cos, s = Math.sin, c = o(n / 2), l = o(r / 2), u = o(i / 2), d = s(n / 2), f = s(r / 2), p = s(i / 2);
		switch (a) {
			case "XYZ":
				this._x = d * l * u + c * f * p, this._y = c * f * u - d * l * p, this._z = c * l * p + d * f * u, this._w = c * l * u - d * f * p;
				break;
			case "YXZ":
				this._x = d * l * u + c * f * p, this._y = c * f * u - d * l * p, this._z = c * l * p - d * f * u, this._w = c * l * u + d * f * p;
				break;
			case "ZXY":
				this._x = d * l * u - c * f * p, this._y = c * f * u + d * l * p, this._z = c * l * p + d * f * u, this._w = c * l * u - d * f * p;
				break;
			case "ZYX":
				this._x = d * l * u - c * f * p, this._y = c * f * u + d * l * p, this._z = c * l * p - d * f * u, this._w = c * l * u + d * f * p;
				break;
			case "YZX":
				this._x = d * l * u + c * f * p, this._y = c * f * u + d * l * p, this._z = c * l * p - d * f * u, this._w = c * l * u - d * f * p;
				break;
			case "XZY":
				this._x = d * l * u - c * f * p, this._y = c * f * u - d * l * p, this._z = c * l * p + d * f * u, this._w = c * l * u + d * f * p;
				break;
			default: console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: " + a);
		}
		return t === !0 && this._onChangeCallback(), this;
	}
	setFromAxisAngle(e, t) {
		let n = t / 2, r = Math.sin(n);
		return this._x = e.x * r, this._y = e.y * r, this._z = e.z * r, this._w = Math.cos(n), this._onChangeCallback(), this;
	}
	setFromRotationMatrix(e) {
		let t = e.elements, n = t[0], r = t[4], i = t[8], a = t[1], o = t[5], s = t[9], c = t[2], l = t[6], u = t[10], d = n + o + u;
		if (d > 0) {
			let e = .5 / Math.sqrt(d + 1);
			this._w = .25 / e, this._x = (l - s) * e, this._y = (i - c) * e, this._z = (a - r) * e;
		} else if (n > o && n > u) {
			let e = 2 * Math.sqrt(1 + n - o - u);
			this._w = (l - s) / e, this._x = .25 * e, this._y = (r + a) / e, this._z = (i + c) / e;
		} else if (o > u) {
			let e = 2 * Math.sqrt(1 + o - n - u);
			this._w = (i - c) / e, this._x = (r + a) / e, this._y = .25 * e, this._z = (s + l) / e;
		} else {
			let e = 2 * Math.sqrt(1 + u - n - o);
			this._w = (a - r) / e, this._x = (i + c) / e, this._y = (s + l) / e, this._z = .25 * e;
		}
		return this._onChangeCallback(), this;
	}
	setFromUnitVectors(e, t) {
		let n = e.dot(t) + 1;
		return n < 1e-8 ? (n = 0, Math.abs(e.x) > Math.abs(e.z) ? (this._x = -e.y, this._y = e.x, this._z = 0, this._w = n) : (this._x = 0, this._y = -e.z, this._z = e.y, this._w = n)) : (this._x = e.y * t.z - e.z * t.y, this._y = e.z * t.x - e.x * t.z, this._z = e.x * t.y - e.y * t.x, this._w = n), this.normalize();
	}
	angleTo(e) {
		return 2 * Math.acos(Math.abs(w(this.dot(e), -1, 1)));
	}
	rotateTowards(e, t) {
		let n = this.angleTo(e);
		if (n === 0) return this;
		let r = Math.min(1, t / n);
		return this.slerp(e, r), this;
	}
	identity() {
		return this.set(0, 0, 0, 1);
	}
	invert() {
		return this.conjugate();
	}
	conjugate() {
		return this._x *= -1, this._y *= -1, this._z *= -1, this._onChangeCallback(), this;
	}
	dot(e) {
		return this._x * e._x + this._y * e._y + this._z * e._z + this._w * e._w;
	}
	lengthSq() {
		return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
	}
	length() {
		return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
	}
	normalize() {
		let e = this.length();
		return e === 0 ? (this._x = 0, this._y = 0, this._z = 0, this._w = 1) : (e = 1 / e, this._x *= e, this._y *= e, this._z *= e, this._w *= e), this._onChangeCallback(), this;
	}
	multiply(e) {
		return this.multiplyQuaternions(this, e);
	}
	premultiply(e) {
		return this.multiplyQuaternions(e, this);
	}
	multiplyQuaternions(e, t) {
		let n = e._x, r = e._y, i = e._z, a = e._w, o = t._x, s = t._y, c = t._z, l = t._w;
		return this._x = n * l + a * o + r * c - i * s, this._y = r * l + a * s + i * o - n * c, this._z = i * l + a * c + n * s - r * o, this._w = a * l - n * o - r * s - i * c, this._onChangeCallback(), this;
	}
	slerp(e, t) {
		if (t === 0) return this;
		if (t === 1) return this.copy(e);
		let n = this._x, r = this._y, i = this._z, a = this._w, o = a * e._w + n * e._x + r * e._y + i * e._z;
		if (o < 0 ? (this._w = -e._w, this._x = -e._x, this._y = -e._y, this._z = -e._z, o = -o) : this.copy(e), o >= 1) return this._w = a, this._x = n, this._y = r, this._z = i, this;
		let s = 1 - o * o;
		if (s <= 2 ** -52) {
			let e = 1 - t;
			return this._w = e * a + t * this._w, this._x = e * n + t * this._x, this._y = e * r + t * this._y, this._z = e * i + t * this._z, this.normalize(), this;
		}
		let c = Math.sqrt(s), l = Math.atan2(c, o), u = Math.sin((1 - t) * l) / c, d = Math.sin(t * l) / c;
		return this._w = a * u + this._w * d, this._x = n * u + this._x * d, this._y = r * u + this._y * d, this._z = i * u + this._z * d, this._onChangeCallback(), this;
	}
	slerpQuaternions(e, t, n) {
		return this.copy(e).slerp(t, n);
	}
	random() {
		let e = 2 * Math.PI * Math.random(), t = 2 * Math.PI * Math.random(), n = Math.random(), r = Math.sqrt(1 - n), i = Math.sqrt(n);
		return this.set(r * Math.sin(e), r * Math.cos(e), i * Math.sin(t), i * Math.cos(t));
	}
	equals(e) {
		return e._x === this._x && e._y === this._y && e._z === this._z && e._w === this._w;
	}
	fromArray(e, t = 0) {
		return this._x = e[t], this._y = e[t + 1], this._z = e[t + 2], this._w = e[t + 3], this._onChangeCallback(), this;
	}
	toArray(e = [], t = 0) {
		return e[t] = this._x, e[t + 1] = this._y, e[t + 2] = this._z, e[t + 3] = this._w, e;
	}
	fromBufferAttribute(e, t) {
		return this._x = e.getX(t), this._y = e.getY(t), this._z = e.getZ(t), this._w = e.getW(t), this._onChangeCallback(), this;
	}
	toJSON() {
		return this.toArray();
	}
	_onChange(e) {
		return this._onChangeCallback = e, this;
	}
	_onChangeCallback() {}
	*[Symbol.iterator]() {
		yield this._x, yield this._y, yield this._z, yield this._w;
	}
}, k = class e {
	constructor(t = 0, n = 0, r = 0) {
		e.prototype.isVector3 = !0, this.x = t, this.y = n, this.z = r;
	}
	set(e, t, n) {
		return n === void 0 && (n = this.z), this.x = e, this.y = t, this.z = n, this;
	}
	setScalar(e) {
		return this.x = e, this.y = e, this.z = e, this;
	}
	setX(e) {
		return this.x = e, this;
	}
	setY(e) {
		return this.y = e, this;
	}
	setZ(e) {
		return this.z = e, this;
	}
	setComponent(e, t) {
		switch (e) {
			case 0:
				this.x = t;
				break;
			case 1:
				this.y = t;
				break;
			case 2:
				this.z = t;
				break;
			default: throw Error("index is out of range: " + e);
		}
		return this;
	}
	getComponent(e) {
		switch (e) {
			case 0: return this.x;
			case 1: return this.y;
			case 2: return this.z;
			default: throw Error("index is out of range: " + e);
		}
	}
	clone() {
		return new this.constructor(this.x, this.y, this.z);
	}
	copy(e) {
		return this.x = e.x, this.y = e.y, this.z = e.z, this;
	}
	add(e) {
		return this.x += e.x, this.y += e.y, this.z += e.z, this;
	}
	addScalar(e) {
		return this.x += e, this.y += e, this.z += e, this;
	}
	addVectors(e, t) {
		return this.x = e.x + t.x, this.y = e.y + t.y, this.z = e.z + t.z, this;
	}
	addScaledVector(e, t) {
		return this.x += e.x * t, this.y += e.y * t, this.z += e.z * t, this;
	}
	sub(e) {
		return this.x -= e.x, this.y -= e.y, this.z -= e.z, this;
	}
	subScalar(e) {
		return this.x -= e, this.y -= e, this.z -= e, this;
	}
	subVectors(e, t) {
		return this.x = e.x - t.x, this.y = e.y - t.y, this.z = e.z - t.z, this;
	}
	multiply(e) {
		return this.x *= e.x, this.y *= e.y, this.z *= e.z, this;
	}
	multiplyScalar(e) {
		return this.x *= e, this.y *= e, this.z *= e, this;
	}
	multiplyVectors(e, t) {
		return this.x = e.x * t.x, this.y = e.y * t.y, this.z = e.z * t.z, this;
	}
	applyEuler(e) {
		return this.applyQuaternion(j.setFromEuler(e));
	}
	applyAxisAngle(e, t) {
		return this.applyQuaternion(j.setFromAxisAngle(e, t));
	}
	applyMatrix3(e) {
		let t = this.x, n = this.y, r = this.z, i = e.elements;
		return this.x = i[0] * t + i[3] * n + i[6] * r, this.y = i[1] * t + i[4] * n + i[7] * r, this.z = i[2] * t + i[5] * n + i[8] * r, this;
	}
	applyNormalMatrix(e) {
		return this.applyMatrix3(e).normalize();
	}
	applyMatrix4(e) {
		let t = this.x, n = this.y, r = this.z, i = e.elements, a = 1 / (i[3] * t + i[7] * n + i[11] * r + i[15]);
		return this.x = (i[0] * t + i[4] * n + i[8] * r + i[12]) * a, this.y = (i[1] * t + i[5] * n + i[9] * r + i[13]) * a, this.z = (i[2] * t + i[6] * n + i[10] * r + i[14]) * a, this;
	}
	applyQuaternion(e) {
		let t = this.x, n = this.y, r = this.z, i = e.x, a = e.y, o = e.z, s = e.w, c = 2 * (a * r - o * n), l = 2 * (o * t - i * r), u = 2 * (i * n - a * t);
		return this.x = t + s * c + a * u - o * l, this.y = n + s * l + o * c - i * u, this.z = r + s * u + i * l - a * c, this;
	}
	project(e) {
		return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix);
	}
	unproject(e) {
		return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld);
	}
	transformDirection(e) {
		let t = this.x, n = this.y, r = this.z, i = e.elements;
		return this.x = i[0] * t + i[4] * n + i[8] * r, this.y = i[1] * t + i[5] * n + i[9] * r, this.z = i[2] * t + i[6] * n + i[10] * r, this.normalize();
	}
	divide(e) {
		return this.x /= e.x, this.y /= e.y, this.z /= e.z, this;
	}
	divideScalar(e) {
		return this.multiplyScalar(1 / e);
	}
	min(e) {
		return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this.z = Math.min(this.z, e.z), this;
	}
	max(e) {
		return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this.z = Math.max(this.z, e.z), this;
	}
	clamp(e, t) {
		return this.x = w(this.x, e.x, t.x), this.y = w(this.y, e.y, t.y), this.z = w(this.z, e.z, t.z), this;
	}
	clampScalar(e, t) {
		return this.x = w(this.x, e, t), this.y = w(this.y, e, t), this.z = w(this.z, e, t), this;
	}
	clampLength(e, t) {
		let n = this.length();
		return this.divideScalar(n || 1).multiplyScalar(w(n, e, t));
	}
	floor() {
		return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this;
	}
	ceil() {
		return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this;
	}
	round() {
		return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this;
	}
	roundToZero() {
		return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this;
	}
	negate() {
		return this.x = -this.x, this.y = -this.y, this.z = -this.z, this;
	}
	dot(e) {
		return this.x * e.x + this.y * e.y + this.z * e.z;
	}
	lengthSq() {
		return this.x * this.x + this.y * this.y + this.z * this.z;
	}
	length() {
		return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
	}
	manhattanLength() {
		return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
	}
	normalize() {
		return this.divideScalar(this.length() || 1);
	}
	setLength(e) {
		return this.normalize().multiplyScalar(e);
	}
	lerp(e, t) {
		return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this.z += (e.z - this.z) * t, this;
	}
	lerpVectors(e, t, n) {
		return this.x = e.x + (t.x - e.x) * n, this.y = e.y + (t.y - e.y) * n, this.z = e.z + (t.z - e.z) * n, this;
	}
	cross(e) {
		return this.crossVectors(this, e);
	}
	crossVectors(e, t) {
		let n = e.x, r = e.y, i = e.z, a = t.x, o = t.y, s = t.z;
		return this.x = r * s - i * o, this.y = i * a - n * s, this.z = n * o - r * a, this;
	}
	projectOnVector(e) {
		let t = e.lengthSq();
		if (t === 0) return this.set(0, 0, 0);
		let n = e.dot(this) / t;
		return this.copy(e).multiplyScalar(n);
	}
	projectOnPlane(e) {
		return A.copy(this).projectOnVector(e), this.sub(A);
	}
	reflect(e) {
		return this.sub(A.copy(e).multiplyScalar(2 * this.dot(e)));
	}
	angleTo(e) {
		let t = Math.sqrt(this.lengthSq() * e.lengthSq());
		if (t === 0) return Math.PI / 2;
		let n = this.dot(e) / t;
		return Math.acos(w(n, -1, 1));
	}
	distanceTo(e) {
		return Math.sqrt(this.distanceToSquared(e));
	}
	distanceToSquared(e) {
		let t = this.x - e.x, n = this.y - e.y, r = this.z - e.z;
		return t * t + n * n + r * r;
	}
	manhattanDistanceTo(e) {
		return Math.abs(this.x - e.x) + Math.abs(this.y - e.y) + Math.abs(this.z - e.z);
	}
	setFromSpherical(e) {
		return this.setFromSphericalCoords(e.radius, e.phi, e.theta);
	}
	setFromSphericalCoords(e, t, n) {
		let r = Math.sin(t) * e;
		return this.x = r * Math.sin(n), this.y = Math.cos(t) * e, this.z = r * Math.cos(n), this;
	}
	setFromCylindrical(e) {
		return this.setFromCylindricalCoords(e.radius, e.theta, e.y);
	}
	setFromCylindricalCoords(e, t, n) {
		return this.x = e * Math.sin(t), this.y = n, this.z = e * Math.cos(t), this;
	}
	setFromMatrixPosition(e) {
		let t = e.elements;
		return this.x = t[12], this.y = t[13], this.z = t[14], this;
	}
	setFromMatrixScale(e) {
		let t = this.setFromMatrixColumn(e, 0).length(), n = this.setFromMatrixColumn(e, 1).length(), r = this.setFromMatrixColumn(e, 2).length();
		return this.x = t, this.y = n, this.z = r, this;
	}
	setFromMatrixColumn(e, t) {
		return this.fromArray(e.elements, t * 4);
	}
	setFromMatrix3Column(e, t) {
		return this.fromArray(e.elements, t * 3);
	}
	setFromEuler(e) {
		return this.x = e._x, this.y = e._y, this.z = e._z, this;
	}
	setFromColor(e) {
		return this.x = e.r, this.y = e.g, this.z = e.b, this;
	}
	equals(e) {
		return e.x === this.x && e.y === this.y && e.z === this.z;
	}
	fromArray(e, t = 0) {
		return this.x = e[t], this.y = e[t + 1], this.z = e[t + 2], this;
	}
	toArray(e = [], t = 0) {
		return e[t] = this.x, e[t + 1] = this.y, e[t + 2] = this.z, e;
	}
	fromBufferAttribute(e, t) {
		return this.x = e.getX(t), this.y = e.getY(t), this.z = e.getZ(t), this;
	}
	random() {
		return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this;
	}
	randomDirection() {
		let e = Math.random() * Math.PI * 2, t = Math.random() * 2 - 1, n = Math.sqrt(1 - t * t);
		return this.x = n * Math.cos(e), this.y = t, this.z = n * Math.sin(e), this;
	}
	*[Symbol.iterator]() {
		yield this.x, yield this.y, yield this.z;
	}
}, A = /*@__PURE__*/ new k(), j = /*@__PURE__*/ new O(), M = class e {
	constructor(t, n, r, i, a, o, s, c, l) {
		e.prototype.isMatrix3 = !0, this.elements = [
			1,
			0,
			0,
			0,
			1,
			0,
			0,
			0,
			1
		], t !== void 0 && this.set(t, n, r, i, a, o, s, c, l);
	}
	set(e, t, n, r, i, a, o, s, c) {
		let l = this.elements;
		return l[0] = e, l[1] = r, l[2] = o, l[3] = t, l[4] = i, l[5] = s, l[6] = n, l[7] = a, l[8] = c, this;
	}
	identity() {
		return this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this;
	}
	copy(e) {
		let t = this.elements, n = e.elements;
		return t[0] = n[0], t[1] = n[1], t[2] = n[2], t[3] = n[3], t[4] = n[4], t[5] = n[5], t[6] = n[6], t[7] = n[7], t[8] = n[8], this;
	}
	extractBasis(e, t, n) {
		return e.setFromMatrix3Column(this, 0), t.setFromMatrix3Column(this, 1), n.setFromMatrix3Column(this, 2), this;
	}
	setFromMatrix4(e) {
		let t = e.elements;
		return this.set(t[0], t[4], t[8], t[1], t[5], t[9], t[2], t[6], t[10]), this;
	}
	multiply(e) {
		return this.multiplyMatrices(this, e);
	}
	premultiply(e) {
		return this.multiplyMatrices(e, this);
	}
	multiplyMatrices(e, t) {
		let n = e.elements, r = t.elements, i = this.elements, a = n[0], o = n[3], s = n[6], c = n[1], l = n[4], u = n[7], d = n[2], f = n[5], p = n[8], m = r[0], h = r[3], g = r[6], _ = r[1], v = r[4], y = r[7], b = r[2], x = r[5], S = r[8];
		return i[0] = a * m + o * _ + s * b, i[3] = a * h + o * v + s * x, i[6] = a * g + o * y + s * S, i[1] = c * m + l * _ + u * b, i[4] = c * h + l * v + u * x, i[7] = c * g + l * y + u * S, i[2] = d * m + f * _ + p * b, i[5] = d * h + f * v + p * x, i[8] = d * g + f * y + p * S, this;
	}
	multiplyScalar(e) {
		let t = this.elements;
		return t[0] *= e, t[3] *= e, t[6] *= e, t[1] *= e, t[4] *= e, t[7] *= e, t[2] *= e, t[5] *= e, t[8] *= e, this;
	}
	determinant() {
		let e = this.elements, t = e[0], n = e[1], r = e[2], i = e[3], a = e[4], o = e[5], s = e[6], c = e[7], l = e[8];
		return t * a * l - t * o * c - n * i * l + n * o * s + r * i * c - r * a * s;
	}
	invert() {
		let e = this.elements, t = e[0], n = e[1], r = e[2], i = e[3], a = e[4], o = e[5], s = e[6], c = e[7], l = e[8], u = l * a - o * c, d = o * s - l * i, f = c * i - a * s, p = t * u + n * d + r * f;
		if (p === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
		let m = 1 / p;
		return e[0] = u * m, e[1] = (r * c - l * n) * m, e[2] = (o * n - r * a) * m, e[3] = d * m, e[4] = (l * t - r * s) * m, e[5] = (r * i - o * t) * m, e[6] = f * m, e[7] = (n * s - c * t) * m, e[8] = (a * t - n * i) * m, this;
	}
	transpose() {
		let e, t = this.elements;
		return e = t[1], t[1] = t[3], t[3] = e, e = t[2], t[2] = t[6], t[6] = e, e = t[5], t[5] = t[7], t[7] = e, this;
	}
	getNormalMatrix(e) {
		return this.setFromMatrix4(e).invert().transpose();
	}
	transposeIntoArray(e) {
		let t = this.elements;
		return e[0] = t[0], e[1] = t[3], e[2] = t[6], e[3] = t[1], e[4] = t[4], e[5] = t[7], e[6] = t[2], e[7] = t[5], e[8] = t[8], this;
	}
	setUvTransform(e, t, n, r, i, a, o) {
		let s = Math.cos(i), c = Math.sin(i);
		return this.set(n * s, n * c, -n * (s * a + c * o) + a + e, -r * c, r * s, -r * (-c * a + s * o) + o + t, 0, 0, 1), this;
	}
	scale(e, t) {
		return this.premultiply(N.makeScale(e, t)), this;
	}
	rotate(e) {
		return this.premultiply(N.makeRotation(-e)), this;
	}
	translate(e, t) {
		return this.premultiply(N.makeTranslation(e, t)), this;
	}
	makeTranslation(e, t) {
		return e.isVector2 ? this.set(1, 0, e.x, 0, 1, e.y, 0, 0, 1) : this.set(1, 0, e, 0, 1, t, 0, 0, 1), this;
	}
	makeRotation(e) {
		let t = Math.cos(e), n = Math.sin(e);
		return this.set(t, -n, 0, n, t, 0, 0, 0, 1), this;
	}
	makeScale(e, t) {
		return this.set(e, 0, 0, 0, t, 0, 0, 0, 1), this;
	}
	equals(e) {
		let t = this.elements, n = e.elements;
		for (let e = 0; e < 9; e++) if (t[e] !== n[e]) return !1;
		return !0;
	}
	fromArray(e, t = 0) {
		for (let n = 0; n < 9; n++) this.elements[n] = e[n + t];
		return this;
	}
	toArray(e = [], t = 0) {
		let n = this.elements;
		return e[t] = n[0], e[t + 1] = n[1], e[t + 2] = n[2], e[t + 3] = n[3], e[t + 4] = n[4], e[t + 5] = n[5], e[t + 6] = n[6], e[t + 7] = n[7], e[t + 8] = n[8], e;
	}
	clone() {
		return new this.constructor().fromArray(this.elements);
	}
}, N = /*@__PURE__*/ new M();
function P(e) {
	return document.createElementNS("http://www.w3.org/1999/xhtml", e);
}
var F = {};
function ee(e) {
	e in F || (F[e] = !0, console.warn(e));
}
var I = /*@__PURE__*/ new M().set(.4123908, .3575843, .1804808, .212639, .7151687, .0721923, .0193308, .1191948, .9505322), te = /*@__PURE__*/ new M().set(3.2409699, -1.5373832, -.4986108, -.9692436, 1.8759675, .0415551, .0556301, -.203977, 1.0569715);
function L() {
	let e = {
		enabled: !0,
		workingColorSpace: v,
		spaces: {},
		convert: function(e, t, n) {
			return this.enabled === !1 || t === n || !t || !n || (this.spaces[t].transfer === "srgb" && (e.r = z(e.r), e.g = z(e.g), e.b = z(e.b)), this.spaces[t].primaries !== this.spaces[n].primaries && (e.applyMatrix3(this.spaces[t].toXYZ), e.applyMatrix3(this.spaces[n].fromXYZ)), this.spaces[n].transfer === "srgb" && (e.r = B(e.r), e.g = B(e.g), e.b = B(e.b))), e;
		},
		workingToColorSpace: function(e, t) {
			return this.convert(e, this.workingColorSpace, t);
		},
		colorSpaceToWorking: function(e, t) {
			return this.convert(e, t, this.workingColorSpace);
		},
		getPrimaries: function(e) {
			return this.spaces[e].primaries;
		},
		getTransfer: function(e) {
			return e === "" ? y : this.spaces[e].transfer;
		},
		getToneMappingMode: function(e) {
			return this.spaces[e].outputColorSpaceConfig.toneMappingMode || "standard";
		},
		getLuminanceCoefficients: function(e, t = this.workingColorSpace) {
			return e.fromArray(this.spaces[t].luminanceCoefficients);
		},
		define: function(e) {
			Object.assign(this.spaces, e);
		},
		_getMatrix: function(e, t, n) {
			return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ);
		},
		_getDrawingBufferColorSpace: function(e) {
			return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace;
		},
		_getUnpackColorSpace: function(e = this.workingColorSpace) {
			return this.spaces[e].workingColorSpaceConfig.unpackColorSpace;
		},
		fromWorkingColorSpace: function(t, n) {
			return ee("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."), e.workingToColorSpace(t, n);
		},
		toWorkingColorSpace: function(t, n) {
			return ee("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."), e.colorSpaceToWorking(t, n);
		}
	}, t = [
		.64,
		.33,
		.3,
		.6,
		.15,
		.06
	], n = [
		.2126,
		.7152,
		.0722
	], r = [.3127, .329];
	return e.define({
		[v]: {
			primaries: t,
			whitePoint: r,
			transfer: y,
			toXYZ: I,
			fromXYZ: te,
			luminanceCoefficients: n,
			workingColorSpaceConfig: { unpackColorSpace: _ },
			outputColorSpaceConfig: { drawingBufferColorSpace: _ }
		},
		[_]: {
			primaries: t,
			whitePoint: r,
			transfer: "srgb",
			toXYZ: I,
			fromXYZ: te,
			luminanceCoefficients: n,
			outputColorSpaceConfig: { drawingBufferColorSpace: _ }
		}
	}), e;
}
var R = /*@__PURE__*/ L();
function z(e) {
	return e < .04045 ? e * .0773993808 : (e * .9478672986 + .0521327014) ** 2.4;
}
function B(e) {
	return e < .0031308 ? e * 12.92 : 1.055 * e ** .41666 - .055;
}
var V, ne = class {
	static getDataURL(e, t = "image/png") {
		if (/^data:/i.test(e.src) || typeof HTMLCanvasElement > "u") return e.src;
		let n;
		if (e instanceof HTMLCanvasElement) n = e;
		else {
			V === void 0 && (V = P("canvas")), V.width = e.width, V.height = e.height;
			let t = V.getContext("2d");
			e instanceof ImageData ? t.putImageData(e, 0, 0) : t.drawImage(e, 0, 0, e.width, e.height), n = V;
		}
		return n.toDataURL(t);
	}
	static sRGBToLinear(e) {
		if (typeof HTMLImageElement < "u" && e instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && e instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && e instanceof ImageBitmap) {
			let t = P("canvas");
			t.width = e.width, t.height = e.height;
			let n = t.getContext("2d");
			n.drawImage(e, 0, 0, e.width, e.height);
			let r = n.getImageData(0, 0, e.width, e.height), i = r.data;
			for (let e = 0; e < i.length; e++) i[e] = z(i[e] / 255) * 255;
			return n.putImageData(r, 0, 0), t;
		}
		if (e.data) {
			let t = e.data.slice(0);
			for (let e = 0; e < t.length; e++) t instanceof Uint8Array || t instanceof Uint8ClampedArray ? t[e] = Math.floor(z(t[e] / 255) * 255) : t[e] = z(t[e]);
			return {
				data: t,
				width: e.width,
				height: e.height
			};
		}
		return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), e;
	}
}, re = 0, ie = class {
	constructor(e = null) {
		this.isSource = !0, Object.defineProperty(this, "id", { value: re++ }), this.uuid = C(), this.data = e, this.dataReady = !0, this.version = 0;
	}
	getSize(e) {
		let t = this.data;
		return typeof HTMLVideoElement < "u" && t instanceof HTMLVideoElement ? e.set(t.videoWidth, t.videoHeight, 0) : t instanceof VideoFrame ? e.set(t.displayHeight, t.displayWidth, 0) : t === null ? e.set(0, 0, 0) : e.set(t.width, t.height, t.depth || 0), e;
	}
	set needsUpdate(e) {
		e === !0 && this.version++;
	}
	toJSON(e) {
		let t = e === void 0 || typeof e == "string";
		if (!t && e.images[this.uuid] !== void 0) return e.images[this.uuid];
		let n = {
			uuid: this.uuid,
			url: ""
		}, r = this.data;
		if (r !== null) {
			let e;
			if (Array.isArray(r)) {
				e = [];
				for (let t = 0, n = r.length; t < n; t++) r[t].isDataTexture ? e.push(ae(r[t].image)) : e.push(ae(r[t]));
			} else e = ae(r);
			n.url = e;
		}
		return t || (e.images[this.uuid] = n), n;
	}
};
function ae(e) {
	return typeof HTMLImageElement < "u" && e instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && e instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && e instanceof ImageBitmap ? ne.getDataURL(e) : e.data ? {
		data: Array.from(e.data),
		width: e.width,
		height: e.height,
		type: e.data.constructor.name
	} : (console.warn("THREE.Texture: Unable to serialize Texture."), {});
}
var oe = 0, se = /*@__PURE__*/ new k(), ce = class r extends x {
	constructor(e = r.DEFAULT_IMAGE, n = r.DEFAULT_MAPPING, o = t, s = t, l = i, u = a, d = c, f = 1009, p = r.DEFAULT_ANISOTROPY, m = "") {
		super(), this.isTexture = !0, Object.defineProperty(this, "id", { value: oe++ }), this.uuid = C(), this.name = "", this.source = new ie(e), this.mipmaps = [], this.mapping = n, this.channel = 0, this.wrapS = o, this.wrapT = s, this.magFilter = l, this.minFilter = u, this.anisotropy = p, this.format = d, this.internalFormat = null, this.type = f, this.offset = new D(0, 0), this.repeat = new D(1, 1), this.center = new D(0, 0), this.rotation = 0, this.matrixAutoUpdate = !0, this.matrix = new M(), this.generateMipmaps = !0, this.premultiplyAlpha = !1, this.flipY = !0, this.unpackAlignment = 4, this.colorSpace = m, this.userData = {}, this.updateRanges = [], this.version = 0, this.onUpdate = null, this.renderTarget = null, this.isRenderTargetTexture = !1, this.isArrayTexture = !!(e && e.depth && e.depth > 1), this.pmremVersion = 0;
	}
	get width() {
		return this.source.getSize(se).x;
	}
	get height() {
		return this.source.getSize(se).y;
	}
	get depth() {
		return this.source.getSize(se).z;
	}
	get image() {
		return this.source.data;
	}
	set image(e = null) {
		this.source.data = e;
	}
	updateMatrix() {
		this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y);
	}
	addUpdateRange(e, t) {
		this.updateRanges.push({
			start: e,
			count: t
		});
	}
	clearUpdateRanges() {
		this.updateRanges.length = 0;
	}
	clone() {
		return new this.constructor().copy(this);
	}
	copy(e) {
		return this.name = e.name, this.source = e.source, this.mipmaps = e.mipmaps.slice(0), this.mapping = e.mapping, this.channel = e.channel, this.wrapS = e.wrapS, this.wrapT = e.wrapT, this.magFilter = e.magFilter, this.minFilter = e.minFilter, this.anisotropy = e.anisotropy, this.format = e.format, this.internalFormat = e.internalFormat, this.type = e.type, this.offset.copy(e.offset), this.repeat.copy(e.repeat), this.center.copy(e.center), this.rotation = e.rotation, this.matrixAutoUpdate = e.matrixAutoUpdate, this.matrix.copy(e.matrix), this.generateMipmaps = e.generateMipmaps, this.premultiplyAlpha = e.premultiplyAlpha, this.flipY = e.flipY, this.unpackAlignment = e.unpackAlignment, this.colorSpace = e.colorSpace, this.renderTarget = e.renderTarget, this.isRenderTargetTexture = e.isRenderTargetTexture, this.isArrayTexture = e.isArrayTexture, this.userData = JSON.parse(JSON.stringify(e.userData)), this.needsUpdate = !0, this;
	}
	setValues(e) {
		for (let t in e) {
			let n = e[t];
			if (n === void 0) {
				console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);
				continue;
			}
			let r = this[t];
			r === void 0 ? console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`) : r && n && r.isVector2 && n.isVector2 || r && n && r.isVector3 && n.isVector3 || r && n && r.isMatrix3 && n.isMatrix3 ? r.copy(n) : this[t] = n;
		}
	}
	toJSON(e) {
		let t = e === void 0 || typeof e == "string";
		if (!t && e.textures[this.uuid] !== void 0) return e.textures[this.uuid];
		let n = {
			metadata: {
				version: 4.7,
				type: "Texture",
				generator: "Texture.toJSON"
			},
			uuid: this.uuid,
			name: this.name,
			image: this.source.toJSON(e).uuid,
			mapping: this.mapping,
			channel: this.channel,
			repeat: [this.repeat.x, this.repeat.y],
			offset: [this.offset.x, this.offset.y],
			center: [this.center.x, this.center.y],
			rotation: this.rotation,
			wrap: [this.wrapS, this.wrapT],
			format: this.format,
			internalFormat: this.internalFormat,
			type: this.type,
			colorSpace: this.colorSpace,
			minFilter: this.minFilter,
			magFilter: this.magFilter,
			anisotropy: this.anisotropy,
			flipY: this.flipY,
			generateMipmaps: this.generateMipmaps,
			premultiplyAlpha: this.premultiplyAlpha,
			unpackAlignment: this.unpackAlignment
		};
		return Object.keys(this.userData).length > 0 && (n.userData = this.userData), t || (e.textures[this.uuid] = n), n;
	}
	dispose() {
		this.dispatchEvent({ type: "dispose" });
	}
	transformUv(r) {
		if (this.mapping !== 300) return r;
		if (r.applyMatrix3(this.matrix), r.x < 0 || r.x > 1) switch (this.wrapS) {
			case e:
				r.x -= Math.floor(r.x);
				break;
			case t:
				r.x = r.x < 0 ? 0 : 1;
				break;
			case n: Math.abs(Math.floor(r.x) % 2) === 1 ? r.x = Math.ceil(r.x) - r.x : r.x -= Math.floor(r.x);
		}
		if (r.y < 0 || r.y > 1) switch (this.wrapT) {
			case e:
				r.y -= Math.floor(r.y);
				break;
			case t:
				r.y = r.y < 0 ? 0 : 1;
				break;
			case n: Math.abs(Math.floor(r.y) % 2) === 1 ? r.y = Math.ceil(r.y) - r.y : r.y -= Math.floor(r.y);
		}
		return this.flipY && (r.y = 1 - r.y), r;
	}
	set needsUpdate(e) {
		e === !0 && (this.version++, this.source.needsUpdate = !0);
	}
	set needsPMREMUpdate(e) {
		e === !0 && this.pmremVersion++;
	}
};
ce.DEFAULT_IMAGE = null, ce.DEFAULT_MAPPING = 300, ce.DEFAULT_ANISOTROPY = 1;
var le = class e {
	constructor(t, n, r, i, a, o, s, c, l, u, d, f, p, m, h, g) {
		e.prototype.isMatrix4 = !0, this.elements = [
			1,
			0,
			0,
			0,
			0,
			1,
			0,
			0,
			0,
			0,
			1,
			0,
			0,
			0,
			0,
			1
		], t !== void 0 && this.set(t, n, r, i, a, o, s, c, l, u, d, f, p, m, h, g);
	}
	set(e, t, n, r, i, a, o, s, c, l, u, d, f, p, m, h) {
		let g = this.elements;
		return g[0] = e, g[4] = t, g[8] = n, g[12] = r, g[1] = i, g[5] = a, g[9] = o, g[13] = s, g[2] = c, g[6] = l, g[10] = u, g[14] = d, g[3] = f, g[7] = p, g[11] = m, g[15] = h, this;
	}
	identity() {
		return this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
	}
	clone() {
		return new e().fromArray(this.elements);
	}
	copy(e) {
		let t = this.elements, n = e.elements;
		return t[0] = n[0], t[1] = n[1], t[2] = n[2], t[3] = n[3], t[4] = n[4], t[5] = n[5], t[6] = n[6], t[7] = n[7], t[8] = n[8], t[9] = n[9], t[10] = n[10], t[11] = n[11], t[12] = n[12], t[13] = n[13], t[14] = n[14], t[15] = n[15], this;
	}
	copyPosition(e) {
		let t = this.elements, n = e.elements;
		return t[12] = n[12], t[13] = n[13], t[14] = n[14], this;
	}
	setFromMatrix3(e) {
		let t = e.elements;
		return this.set(t[0], t[3], t[6], 0, t[1], t[4], t[7], 0, t[2], t[5], t[8], 0, 0, 0, 0, 1), this;
	}
	extractBasis(e, t, n) {
		return e.setFromMatrixColumn(this, 0), t.setFromMatrixColumn(this, 1), n.setFromMatrixColumn(this, 2), this;
	}
	makeBasis(e, t, n) {
		return this.set(e.x, t.x, n.x, 0, e.y, t.y, n.y, 0, e.z, t.z, n.z, 0, 0, 0, 0, 1), this;
	}
	extractRotation(e) {
		let t = this.elements, n = e.elements, r = 1 / ue.setFromMatrixColumn(e, 0).length(), i = 1 / ue.setFromMatrixColumn(e, 1).length(), a = 1 / ue.setFromMatrixColumn(e, 2).length();
		return t[0] = n[0] * r, t[1] = n[1] * r, t[2] = n[2] * r, t[3] = 0, t[4] = n[4] * i, t[5] = n[5] * i, t[6] = n[6] * i, t[7] = 0, t[8] = n[8] * a, t[9] = n[9] * a, t[10] = n[10] * a, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, this;
	}
	makeRotationFromEuler(e) {
		let t = this.elements, n = e.x, r = e.y, i = e.z, a = Math.cos(n), o = Math.sin(n), s = Math.cos(r), c = Math.sin(r), l = Math.cos(i), u = Math.sin(i);
		if (e.order === "XYZ") {
			let e = a * l, n = a * u, r = o * l, i = o * u;
			t[0] = s * l, t[4] = -s * u, t[8] = c, t[1] = n + r * c, t[5] = e - i * c, t[9] = -o * s, t[2] = i - e * c, t[6] = r + n * c, t[10] = a * s;
		} else if (e.order === "YXZ") {
			let e = s * l, n = s * u, r = c * l, i = c * u;
			t[0] = e + i * o, t[4] = r * o - n, t[8] = a * c, t[1] = a * u, t[5] = a * l, t[9] = -o, t[2] = n * o - r, t[6] = i + e * o, t[10] = a * s;
		} else if (e.order === "ZXY") {
			let e = s * l, n = s * u, r = c * l, i = c * u;
			t[0] = e - i * o, t[4] = -a * u, t[8] = r + n * o, t[1] = n + r * o, t[5] = a * l, t[9] = i - e * o, t[2] = -a * c, t[6] = o, t[10] = a * s;
		} else if (e.order === "ZYX") {
			let e = a * l, n = a * u, r = o * l, i = o * u;
			t[0] = s * l, t[4] = r * c - n, t[8] = e * c + i, t[1] = s * u, t[5] = i * c + e, t[9] = n * c - r, t[2] = -c, t[6] = o * s, t[10] = a * s;
		} else if (e.order === "YZX") {
			let e = a * s, n = a * c, r = o * s, i = o * c;
			t[0] = s * l, t[4] = i - e * u, t[8] = r * u + n, t[1] = u, t[5] = a * l, t[9] = -o * l, t[2] = -c * l, t[6] = n * u + r, t[10] = e - i * u;
		} else if (e.order === "XZY") {
			let e = a * s, n = a * c, r = o * s, i = o * c;
			t[0] = s * l, t[4] = -u, t[8] = c * l, t[1] = e * u + i, t[5] = a * l, t[9] = n * u - r, t[2] = r * u - n, t[6] = o * l, t[10] = i * u + e;
		}
		return t[3] = 0, t[7] = 0, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, this;
	}
	makeRotationFromQuaternion(e) {
		return this.compose(fe, e, pe);
	}
	lookAt(e, t, n) {
		let r = this.elements;
		return H.subVectors(e, t), H.lengthSq() === 0 && (H.z = 1), H.normalize(), me.crossVectors(n, H), me.lengthSq() === 0 && (Math.abs(n.z) === 1 ? H.x += 1e-4 : H.z += 1e-4, H.normalize(), me.crossVectors(n, H)), me.normalize(), he.crossVectors(H, me), r[0] = me.x, r[4] = he.x, r[8] = H.x, r[1] = me.y, r[5] = he.y, r[9] = H.y, r[2] = me.z, r[6] = he.z, r[10] = H.z, this;
	}
	multiply(e) {
		return this.multiplyMatrices(this, e);
	}
	premultiply(e) {
		return this.multiplyMatrices(e, this);
	}
	multiplyMatrices(e, t) {
		let n = e.elements, r = t.elements, i = this.elements, a = n[0], o = n[4], s = n[8], c = n[12], l = n[1], u = n[5], d = n[9], f = n[13], p = n[2], m = n[6], h = n[10], g = n[14], _ = n[3], v = n[7], y = n[11], b = n[15], x = r[0], S = r[4], C = r[8], w = r[12], T = r[1], E = r[5], D = r[9], O = r[13], k = r[2], A = r[6], j = r[10], M = r[14], N = r[3], P = r[7], F = r[11], ee = r[15];
		return i[0] = a * x + o * T + s * k + c * N, i[4] = a * S + o * E + s * A + c * P, i[8] = a * C + o * D + s * j + c * F, i[12] = a * w + o * O + s * M + c * ee, i[1] = l * x + u * T + d * k + f * N, i[5] = l * S + u * E + d * A + f * P, i[9] = l * C + u * D + d * j + f * F, i[13] = l * w + u * O + d * M + f * ee, i[2] = p * x + m * T + h * k + g * N, i[6] = p * S + m * E + h * A + g * P, i[10] = p * C + m * D + h * j + g * F, i[14] = p * w + m * O + h * M + g * ee, i[3] = _ * x + v * T + y * k + b * N, i[7] = _ * S + v * E + y * A + b * P, i[11] = _ * C + v * D + y * j + b * F, i[15] = _ * w + v * O + y * M + b * ee, this;
	}
	multiplyScalar(e) {
		let t = this.elements;
		return t[0] *= e, t[4] *= e, t[8] *= e, t[12] *= e, t[1] *= e, t[5] *= e, t[9] *= e, t[13] *= e, t[2] *= e, t[6] *= e, t[10] *= e, t[14] *= e, t[3] *= e, t[7] *= e, t[11] *= e, t[15] *= e, this;
	}
	determinant() {
		let e = this.elements, t = e[0], n = e[4], r = e[8], i = e[12], a = e[1], o = e[5], s = e[9], c = e[13], l = e[2], u = e[6], d = e[10], f = e[14], p = e[3], m = e[7], h = e[11], g = e[15];
		return p * (+i * s * u - r * c * u - i * o * d + n * c * d + r * o * f - n * s * f) + m * (+t * s * f - t * c * d + i * a * d - r * a * f + r * c * l - i * s * l) + h * (+t * c * u - t * o * f - i * a * u + n * a * f + i * o * l - n * c * l) + g * (-r * o * l - t * s * u + t * o * d + r * a * u - n * a * d + n * s * l);
	}
	transpose() {
		let e = this.elements, t;
		return t = e[1], e[1] = e[4], e[4] = t, t = e[2], e[2] = e[8], e[8] = t, t = e[6], e[6] = e[9], e[9] = t, t = e[3], e[3] = e[12], e[12] = t, t = e[7], e[7] = e[13], e[13] = t, t = e[11], e[11] = e[14], e[14] = t, this;
	}
	setPosition(e, t, n) {
		let r = this.elements;
		return e.isVector3 ? (r[12] = e.x, r[13] = e.y, r[14] = e.z) : (r[12] = e, r[13] = t, r[14] = n), this;
	}
	invert() {
		let e = this.elements, t = e[0], n = e[1], r = e[2], i = e[3], a = e[4], o = e[5], s = e[6], c = e[7], l = e[8], u = e[9], d = e[10], f = e[11], p = e[12], m = e[13], h = e[14], g = e[15], _ = u * h * c - m * d * c + m * s * f - o * h * f - u * s * g + o * d * g, v = p * d * c - l * h * c - p * s * f + a * h * f + l * s * g - a * d * g, y = l * m * c - p * u * c + p * o * f - a * m * f - l * o * g + a * u * g, b = p * u * s - l * m * s - p * o * d + a * m * d + l * o * h - a * u * h, x = t * _ + n * v + r * y + i * b;
		if (x === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
		let S = 1 / x;
		return e[0] = _ * S, e[1] = (m * d * i - u * h * i - m * r * f + n * h * f + u * r * g - n * d * g) * S, e[2] = (o * h * i - m * s * i + m * r * c - n * h * c - o * r * g + n * s * g) * S, e[3] = (u * s * i - o * d * i - u * r * c + n * d * c + o * r * f - n * s * f) * S, e[4] = v * S, e[5] = (l * h * i - p * d * i + p * r * f - t * h * f - l * r * g + t * d * g) * S, e[6] = (p * s * i - a * h * i - p * r * c + t * h * c + a * r * g - t * s * g) * S, e[7] = (a * d * i - l * s * i + l * r * c - t * d * c - a * r * f + t * s * f) * S, e[8] = y * S, e[9] = (p * u * i - l * m * i - p * n * f + t * m * f + l * n * g - t * u * g) * S, e[10] = (a * m * i - p * o * i + p * n * c - t * m * c - a * n * g + t * o * g) * S, e[11] = (l * o * i - a * u * i - l * n * c + t * u * c + a * n * f - t * o * f) * S, e[12] = b * S, e[13] = (l * m * r - p * u * r + p * n * d - t * m * d - l * n * h + t * u * h) * S, e[14] = (p * o * r - a * m * r - p * n * s + t * m * s + a * n * h - t * o * h) * S, e[15] = (a * u * r - l * o * r + l * n * s - t * u * s - a * n * d + t * o * d) * S, this;
	}
	scale(e) {
		let t = this.elements, n = e.x, r = e.y, i = e.z;
		return t[0] *= n, t[4] *= r, t[8] *= i, t[1] *= n, t[5] *= r, t[9] *= i, t[2] *= n, t[6] *= r, t[10] *= i, t[3] *= n, t[7] *= r, t[11] *= i, this;
	}
	getMaxScaleOnAxis() {
		let e = this.elements, t = e[0] * e[0] + e[1] * e[1] + e[2] * e[2], n = e[4] * e[4] + e[5] * e[5] + e[6] * e[6], r = e[8] * e[8] + e[9] * e[9] + e[10] * e[10];
		return Math.sqrt(Math.max(t, n, r));
	}
	makeTranslation(e, t, n) {
		return e.isVector3 ? this.set(1, 0, 0, e.x, 0, 1, 0, e.y, 0, 0, 1, e.z, 0, 0, 0, 1) : this.set(1, 0, 0, e, 0, 1, 0, t, 0, 0, 1, n, 0, 0, 0, 1), this;
	}
	makeRotationX(e) {
		let t = Math.cos(e), n = Math.sin(e);
		return this.set(1, 0, 0, 0, 0, t, -n, 0, 0, n, t, 0, 0, 0, 0, 1), this;
	}
	makeRotationY(e) {
		let t = Math.cos(e), n = Math.sin(e);
		return this.set(t, 0, n, 0, 0, 1, 0, 0, -n, 0, t, 0, 0, 0, 0, 1), this;
	}
	makeRotationZ(e) {
		let t = Math.cos(e), n = Math.sin(e);
		return this.set(t, -n, 0, 0, n, t, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
	}
	makeRotationAxis(e, t) {
		let n = Math.cos(t), r = Math.sin(t), i = 1 - n, a = e.x, o = e.y, s = e.z, c = i * a, l = i * o;
		return this.set(c * a + n, c * o - r * s, c * s + r * o, 0, c * o + r * s, l * o + n, l * s - r * a, 0, c * s - r * o, l * s + r * a, i * s * s + n, 0, 0, 0, 0, 1), this;
	}
	makeScale(e, t, n) {
		return this.set(e, 0, 0, 0, 0, t, 0, 0, 0, 0, n, 0, 0, 0, 0, 1), this;
	}
	makeShear(e, t, n, r, i, a) {
		return this.set(1, n, i, 0, e, 1, a, 0, t, r, 1, 0, 0, 0, 0, 1), this;
	}
	compose(e, t, n) {
		let r = this.elements, i = t._x, a = t._y, o = t._z, s = t._w, c = i + i, l = a + a, u = o + o, d = i * c, f = i * l, p = i * u, m = a * l, h = a * u, g = o * u, _ = s * c, v = s * l, y = s * u, b = n.x, x = n.y, S = n.z;
		return r[0] = (1 - (m + g)) * b, r[1] = (f + y) * b, r[2] = (p - v) * b, r[3] = 0, r[4] = (f - y) * x, r[5] = (1 - (d + g)) * x, r[6] = (h + _) * x, r[7] = 0, r[8] = (p + v) * S, r[9] = (h - _) * S, r[10] = (1 - (d + m)) * S, r[11] = 0, r[12] = e.x, r[13] = e.y, r[14] = e.z, r[15] = 1, this;
	}
	decompose(e, t, n) {
		let r = this.elements, i = ue.set(r[0], r[1], r[2]).length(), a = ue.set(r[4], r[5], r[6]).length(), o = ue.set(r[8], r[9], r[10]).length();
		this.determinant() < 0 && (i = -i), e.x = r[12], e.y = r[13], e.z = r[14], de.copy(this);
		let s = 1 / i, c = 1 / a, l = 1 / o;
		return de.elements[0] *= s, de.elements[1] *= s, de.elements[2] *= s, de.elements[4] *= c, de.elements[5] *= c, de.elements[6] *= c, de.elements[8] *= l, de.elements[9] *= l, de.elements[10] *= l, t.setFromRotationMatrix(de), n.x = i, n.y = a, n.z = o, this;
	}
	makePerspective(e, t, n, r, i, a, o = b, s = !1) {
		let c = this.elements, l = 2 * i / (t - e), u = 2 * i / (n - r), d = (t + e) / (t - e), f = (n + r) / (n - r), p, m;
		if (s) p = i / (a - i), m = a * i / (a - i);
		else if (o === 2e3) p = -(a + i) / (a - i), m = -2 * a * i / (a - i);
		else if (o === 2001) p = -a / (a - i), m = -a * i / (a - i);
		else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + o);
		return c[0] = l, c[4] = 0, c[8] = d, c[12] = 0, c[1] = 0, c[5] = u, c[9] = f, c[13] = 0, c[2] = 0, c[6] = 0, c[10] = p, c[14] = m, c[3] = 0, c[7] = 0, c[11] = -1, c[15] = 0, this;
	}
	makeOrthographic(e, t, n, r, i, a, o = b, s = !1) {
		let c = this.elements, l = 2 / (t - e), u = 2 / (n - r), d = -(t + e) / (t - e), f = -(n + r) / (n - r), p, m;
		if (s) p = 1 / (a - i), m = a / (a - i);
		else if (o === 2e3) p = -2 / (a - i), m = -(a + i) / (a - i);
		else if (o === 2001) p = -1 / (a - i), m = -i / (a - i);
		else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + o);
		return c[0] = l, c[4] = 0, c[8] = 0, c[12] = d, c[1] = 0, c[5] = u, c[9] = 0, c[13] = f, c[2] = 0, c[6] = 0, c[10] = p, c[14] = m, c[3] = 0, c[7] = 0, c[11] = 0, c[15] = 1, this;
	}
	equals(e) {
		let t = this.elements, n = e.elements;
		for (let e = 0; e < 16; e++) if (t[e] !== n[e]) return !1;
		return !0;
	}
	fromArray(e, t = 0) {
		for (let n = 0; n < 16; n++) this.elements[n] = e[n + t];
		return this;
	}
	toArray(e = [], t = 0) {
		let n = this.elements;
		return e[t] = n[0], e[t + 1] = n[1], e[t + 2] = n[2], e[t + 3] = n[3], e[t + 4] = n[4], e[t + 5] = n[5], e[t + 6] = n[6], e[t + 7] = n[7], e[t + 8] = n[8], e[t + 9] = n[9], e[t + 10] = n[10], e[t + 11] = n[11], e[t + 12] = n[12], e[t + 13] = n[13], e[t + 14] = n[14], e[t + 15] = n[15], e;
	}
}, ue = /*@__PURE__*/ new k(), de = /*@__PURE__*/ new le(), fe = /*@__PURE__*/ new k(0, 0, 0), pe = /*@__PURE__*/ new k(1, 1, 1), me = /*@__PURE__*/ new k(), he = /*@__PURE__*/ new k(), H = /*@__PURE__*/ new k(), U = /*@__PURE__*/ new le(), ge = /*@__PURE__*/ new O(), _e = class e {
	constructor(t = 0, n = 0, r = 0, i = e.DEFAULT_ORDER) {
		this.isEuler = !0, this._x = t, this._y = n, this._z = r, this._order = i;
	}
	get x() {
		return this._x;
	}
	set x(e) {
		this._x = e, this._onChangeCallback();
	}
	get y() {
		return this._y;
	}
	set y(e) {
		this._y = e, this._onChangeCallback();
	}
	get z() {
		return this._z;
	}
	set z(e) {
		this._z = e, this._onChangeCallback();
	}
	get order() {
		return this._order;
	}
	set order(e) {
		this._order = e, this._onChangeCallback();
	}
	set(e, t, n, r = this._order) {
		return this._x = e, this._y = t, this._z = n, this._order = r, this._onChangeCallback(), this;
	}
	clone() {
		return new this.constructor(this._x, this._y, this._z, this._order);
	}
	copy(e) {
		return this._x = e._x, this._y = e._y, this._z = e._z, this._order = e._order, this._onChangeCallback(), this;
	}
	setFromRotationMatrix(e, t = this._order, n = !0) {
		let r = e.elements, i = r[0], a = r[4], o = r[8], s = r[1], c = r[5], l = r[9], u = r[2], d = r[6], f = r[10];
		switch (t) {
			case "XYZ":
				this._y = Math.asin(w(o, -1, 1)), Math.abs(o) < .9999999 ? (this._x = Math.atan2(-l, f), this._z = Math.atan2(-a, i)) : (this._x = Math.atan2(d, c), this._z = 0);
				break;
			case "YXZ":
				this._x = Math.asin(-w(l, -1, 1)), Math.abs(l) < .9999999 ? (this._y = Math.atan2(o, f), this._z = Math.atan2(s, c)) : (this._y = Math.atan2(-u, i), this._z = 0);
				break;
			case "ZXY":
				this._x = Math.asin(w(d, -1, 1)), Math.abs(d) < .9999999 ? (this._y = Math.atan2(-u, f), this._z = Math.atan2(-a, c)) : (this._y = 0, this._z = Math.atan2(s, i));
				break;
			case "ZYX":
				this._y = Math.asin(-w(u, -1, 1)), Math.abs(u) < .9999999 ? (this._x = Math.atan2(d, f), this._z = Math.atan2(s, i)) : (this._x = 0, this._z = Math.atan2(-a, c));
				break;
			case "YZX":
				this._z = Math.asin(w(s, -1, 1)), Math.abs(s) < .9999999 ? (this._x = Math.atan2(-l, c), this._y = Math.atan2(-u, i)) : (this._x = 0, this._y = Math.atan2(o, f));
				break;
			case "XZY":
				this._z = Math.asin(-w(a, -1, 1)), Math.abs(a) < .9999999 ? (this._x = Math.atan2(d, c), this._y = Math.atan2(o, i)) : (this._x = Math.atan2(-l, f), this._y = 0);
				break;
			default: console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " + t);
		}
		return this._order = t, n === !0 && this._onChangeCallback(), this;
	}
	setFromQuaternion(e, t, n) {
		return U.makeRotationFromQuaternion(e), this.setFromRotationMatrix(U, t, n);
	}
	setFromVector3(e, t = this._order) {
		return this.set(e.x, e.y, e.z, t);
	}
	reorder(e) {
		return ge.setFromEuler(this), this.setFromQuaternion(ge, e);
	}
	equals(e) {
		return e._x === this._x && e._y === this._y && e._z === this._z && e._order === this._order;
	}
	fromArray(e) {
		return this._x = e[0], this._y = e[1], this._z = e[2], e[3] !== void 0 && (this._order = e[3]), this._onChangeCallback(), this;
	}
	toArray(e = [], t = 0) {
		return e[t] = this._x, e[t + 1] = this._y, e[t + 2] = this._z, e[t + 3] = this._order, e;
	}
	_onChange(e) {
		return this._onChangeCallback = e, this;
	}
	_onChangeCallback() {}
	*[Symbol.iterator]() {
		yield this._x, yield this._y, yield this._z, yield this._order;
	}
};
_e.DEFAULT_ORDER = "XYZ";
var W = class {
	constructor() {
		this.mask = 1;
	}
	set(e) {
		this.mask = 1 << e >>> 0;
	}
	enable(e) {
		this.mask |= 1 << e;
	}
	enableAll() {
		this.mask = -1;
	}
	toggle(e) {
		this.mask ^= 1 << e;
	}
	disable(e) {
		this.mask &= ~(1 << e);
	}
	disableAll() {
		this.mask = 0;
	}
	test(e) {
		return (this.mask & e.mask) !== 0;
	}
	isEnabled(e) {
		return !!(this.mask & 1 << e);
	}
}, G = 0, ve = /*@__PURE__*/ new k(), K = /*@__PURE__*/ new O(), q = /*@__PURE__*/ new le(), ye = /*@__PURE__*/ new k(), be = /*@__PURE__*/ new k(), xe = /*@__PURE__*/ new k(), Se = /*@__PURE__*/ new O(), Ce = /*@__PURE__*/ new k(1, 0, 0), we = /*@__PURE__*/ new k(0, 1, 0), Te = /*@__PURE__*/ new k(0, 0, 1), Ee = { type: "added" }, De = { type: "removed" }, Oe = {
	type: "childadded",
	child: null
}, ke = {
	type: "childremoved",
	child: null
}, Ae = class e extends x {
	constructor() {
		super(), this.isObject3D = !0, Object.defineProperty(this, "id", { value: G++ }), this.uuid = C(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = e.DEFAULT_UP.clone();
		let t = new k(), n = new _e(), r = new O(), i = new k(1, 1, 1);
		function a() {
			r.setFromEuler(n, !1);
		}
		function o() {
			n.setFromQuaternion(r, void 0, !1);
		}
		n._onChange(a), r._onChange(o), Object.defineProperties(this, {
			position: {
				configurable: !0,
				enumerable: !0,
				value: t
			},
			rotation: {
				configurable: !0,
				enumerable: !0,
				value: n
			},
			quaternion: {
				configurable: !0,
				enumerable: !0,
				value: r
			},
			scale: {
				configurable: !0,
				enumerable: !0,
				value: i
			},
			modelViewMatrix: { value: new le() },
			normalMatrix: { value: new M() }
		}), this.matrix = new le(), this.matrixWorld = new le(), this.matrixAutoUpdate = e.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = !1, this.layers = new W(), this.visible = !0, this.castShadow = !1, this.receiveShadow = !1, this.frustumCulled = !0, this.renderOrder = 0, this.animations = [], this.customDepthMaterial = void 0, this.customDistanceMaterial = void 0, this.userData = {};
	}
	onBeforeShadow() {}
	onAfterShadow() {}
	onBeforeRender() {}
	onAfterRender() {}
	applyMatrix4(e) {
		this.matrixAutoUpdate && this.updateMatrix(), this.matrix.premultiply(e), this.matrix.decompose(this.position, this.quaternion, this.scale);
	}
	applyQuaternion(e) {
		return this.quaternion.premultiply(e), this;
	}
	setRotationFromAxisAngle(e, t) {
		this.quaternion.setFromAxisAngle(e, t);
	}
	setRotationFromEuler(e) {
		this.quaternion.setFromEuler(e, !0);
	}
	setRotationFromMatrix(e) {
		this.quaternion.setFromRotationMatrix(e);
	}
	setRotationFromQuaternion(e) {
		this.quaternion.copy(e);
	}
	rotateOnAxis(e, t) {
		return K.setFromAxisAngle(e, t), this.quaternion.multiply(K), this;
	}
	rotateOnWorldAxis(e, t) {
		return K.setFromAxisAngle(e, t), this.quaternion.premultiply(K), this;
	}
	rotateX(e) {
		return this.rotateOnAxis(Ce, e);
	}
	rotateY(e) {
		return this.rotateOnAxis(we, e);
	}
	rotateZ(e) {
		return this.rotateOnAxis(Te, e);
	}
	translateOnAxis(e, t) {
		return ve.copy(e).applyQuaternion(this.quaternion), this.position.add(ve.multiplyScalar(t)), this;
	}
	translateX(e) {
		return this.translateOnAxis(Ce, e);
	}
	translateY(e) {
		return this.translateOnAxis(we, e);
	}
	translateZ(e) {
		return this.translateOnAxis(Te, e);
	}
	localToWorld(e) {
		return this.updateWorldMatrix(!0, !1), e.applyMatrix4(this.matrixWorld);
	}
	worldToLocal(e) {
		return this.updateWorldMatrix(!0, !1), e.applyMatrix4(q.copy(this.matrixWorld).invert());
	}
	lookAt(e, t, n) {
		e.isVector3 ? ye.copy(e) : ye.set(e, t, n);
		let r = this.parent;
		this.updateWorldMatrix(!0, !1), be.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? q.lookAt(be, ye, this.up) : q.lookAt(ye, be, this.up), this.quaternion.setFromRotationMatrix(q), r && (q.extractRotation(r.matrixWorld), K.setFromRotationMatrix(q), this.quaternion.premultiply(K.invert()));
	}
	add(e) {
		if (arguments.length > 1) {
			for (let e = 0; e < arguments.length; e++) this.add(arguments[e]);
			return this;
		}
		return e === this ? (console.error("THREE.Object3D.add: object can't be added as a child of itself.", e), this) : (e && e.isObject3D ? (e.removeFromParent(), e.parent = this, this.children.push(e), e.dispatchEvent(Ee), Oe.child = e, this.dispatchEvent(Oe), Oe.child = null) : console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.", e), this);
	}
	remove(e) {
		if (arguments.length > 1) {
			for (let e = 0; e < arguments.length; e++) this.remove(arguments[e]);
			return this;
		}
		let t = this.children.indexOf(e);
		return t !== -1 && (e.parent = null, this.children.splice(t, 1), e.dispatchEvent(De), ke.child = e, this.dispatchEvent(ke), ke.child = null), this;
	}
	removeFromParent() {
		let e = this.parent;
		return e !== null && e.remove(this), this;
	}
	clear() {
		return this.remove(...this.children);
	}
	attach(e) {
		return this.updateWorldMatrix(!0, !1), q.copy(this.matrixWorld).invert(), e.parent !== null && (e.parent.updateWorldMatrix(!0, !1), q.multiply(e.parent.matrixWorld)), e.applyMatrix4(q), e.removeFromParent(), e.parent = this, this.children.push(e), e.updateWorldMatrix(!1, !0), e.dispatchEvent(Ee), Oe.child = e, this.dispatchEvent(Oe), Oe.child = null, this;
	}
	getObjectById(e) {
		return this.getObjectByProperty("id", e);
	}
	getObjectByName(e) {
		return this.getObjectByProperty("name", e);
	}
	getObjectByProperty(e, t) {
		if (this[e] === t) return this;
		for (let n = 0, r = this.children.length; n < r; n++) {
			let r = this.children[n].getObjectByProperty(e, t);
			if (r !== void 0) return r;
		}
	}
	getObjectsByProperty(e, t, n = []) {
		this[e] === t && n.push(this);
		let r = this.children;
		for (let i = 0, a = r.length; i < a; i++) r[i].getObjectsByProperty(e, t, n);
		return n;
	}
	getWorldPosition(e) {
		return this.updateWorldMatrix(!0, !1), e.setFromMatrixPosition(this.matrixWorld);
	}
	getWorldQuaternion(e) {
		return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(be, e, xe), e;
	}
	getWorldScale(e) {
		return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(be, Se, e), e;
	}
	getWorldDirection(e) {
		this.updateWorldMatrix(!0, !1);
		let t = this.matrixWorld.elements;
		return e.set(t[8], t[9], t[10]).normalize();
	}
	raycast() {}
	traverse(e) {
		e(this);
		let t = this.children;
		for (let n = 0, r = t.length; n < r; n++) t[n].traverse(e);
	}
	traverseVisible(e) {
		if (this.visible === !1) return;
		e(this);
		let t = this.children;
		for (let n = 0, r = t.length; n < r; n++) t[n].traverseVisible(e);
	}
	traverseAncestors(e) {
		let t = this.parent;
		t !== null && (e(t), t.traverseAncestors(e));
	}
	updateMatrix() {
		this.matrix.compose(this.position, this.quaternion, this.scale), this.matrixWorldNeedsUpdate = !0;
	}
	updateMatrixWorld(e) {
		this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || e) && (this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = !1, e = !0);
		let t = this.children;
		for (let n = 0, r = t.length; n < r; n++) t[n].updateMatrixWorld(e);
	}
	updateWorldMatrix(e, t) {
		let n = this.parent;
		if (e === !0 && n !== null && n.updateWorldMatrix(!0, !1), this.matrixAutoUpdate && this.updateMatrix(), this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), t === !0) {
			let e = this.children;
			for (let t = 0, n = e.length; t < n; t++) e[t].updateWorldMatrix(!1, !0);
		}
	}
	toJSON(e) {
		let t = e === void 0 || typeof e == "string", n = {};
		t && (e = {
			geometries: {},
			materials: {},
			textures: {},
			images: {},
			shapes: {},
			skeletons: {},
			animations: {},
			nodes: {}
		}, n.metadata = {
			version: 4.7,
			type: "Object",
			generator: "Object3D.toJSON"
		});
		let r = {};
		r.uuid = this.uuid, r.type = this.type, this.name !== "" && (r.name = this.name), this.castShadow === !0 && (r.castShadow = !0), this.receiveShadow === !0 && (r.receiveShadow = !0), this.visible === !1 && (r.visible = !1), this.frustumCulled === !1 && (r.frustumCulled = !1), this.renderOrder !== 0 && (r.renderOrder = this.renderOrder), Object.keys(this.userData).length > 0 && (r.userData = this.userData), r.layers = this.layers.mask, r.matrix = this.matrix.toArray(), r.up = this.up.toArray(), this.matrixAutoUpdate === !1 && (r.matrixAutoUpdate = !1), this.isInstancedMesh && (r.type = "InstancedMesh", r.count = this.count, r.instanceMatrix = this.instanceMatrix.toJSON(), this.instanceColor !== null && (r.instanceColor = this.instanceColor.toJSON())), this.isBatchedMesh && (r.type = "BatchedMesh", r.perObjectFrustumCulled = this.perObjectFrustumCulled, r.sortObjects = this.sortObjects, r.drawRanges = this._drawRanges, r.reservedRanges = this._reservedRanges, r.geometryInfo = this._geometryInfo.map((e) => ({
			...e,
			boundingBox: e.boundingBox ? e.boundingBox.toJSON() : void 0,
			boundingSphere: e.boundingSphere ? e.boundingSphere.toJSON() : void 0
		})), r.instanceInfo = this._instanceInfo.map((e) => ({ ...e })), r.availableInstanceIds = this._availableInstanceIds.slice(), r.availableGeometryIds = this._availableGeometryIds.slice(), r.nextIndexStart = this._nextIndexStart, r.nextVertexStart = this._nextVertexStart, r.geometryCount = this._geometryCount, r.maxInstanceCount = this._maxInstanceCount, r.maxVertexCount = this._maxVertexCount, r.maxIndexCount = this._maxIndexCount, r.geometryInitialized = this._geometryInitialized, r.matricesTexture = this._matricesTexture.toJSON(e), r.indirectTexture = this._indirectTexture.toJSON(e), this._colorsTexture !== null && (r.colorsTexture = this._colorsTexture.toJSON(e)), this.boundingSphere !== null && (r.boundingSphere = this.boundingSphere.toJSON()), this.boundingBox !== null && (r.boundingBox = this.boundingBox.toJSON()));
		function i(t, n) {
			return t[n.uuid] === void 0 && (t[n.uuid] = n.toJSON(e)), n.uuid;
		}
		if (this.isScene) this.background && (this.background.isColor ? r.background = this.background.toJSON() : this.background.isTexture && (r.background = this.background.toJSON(e).uuid)), this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== !0 && (r.environment = this.environment.toJSON(e).uuid);
		else if (this.isMesh || this.isLine || this.isPoints) {
			r.geometry = i(e.geometries, this.geometry);
			let t = this.geometry.parameters;
			if (t !== void 0 && t.shapes !== void 0) {
				let n = t.shapes;
				if (Array.isArray(n)) for (let t = 0, r = n.length; t < r; t++) {
					let r = n[t];
					i(e.shapes, r);
				}
				else i(e.shapes, n);
			}
		}
		if (this.isSkinnedMesh && (r.bindMode = this.bindMode, r.bindMatrix = this.bindMatrix.toArray(), this.skeleton !== void 0 && (i(e.skeletons, this.skeleton), r.skeleton = this.skeleton.uuid)), this.material !== void 0) {
			if (Array.isArray(this.material)) {
				let t = [];
				for (let n = 0, r = this.material.length; n < r; n++) t.push(i(e.materials, this.material[n]));
				r.material = t;
			} else r.material = i(e.materials, this.material);
		}
		if (this.children.length > 0) {
			r.children = [];
			for (let t = 0; t < this.children.length; t++) r.children.push(this.children[t].toJSON(e).object);
		}
		if (this.animations.length > 0) {
			r.animations = [];
			for (let t = 0; t < this.animations.length; t++) {
				let n = this.animations[t];
				r.animations.push(i(e.animations, n));
			}
		}
		if (t) {
			let t = a(e.geometries), r = a(e.materials), i = a(e.textures), o = a(e.images), s = a(e.shapes), c = a(e.skeletons), l = a(e.animations), u = a(e.nodes);
			t.length > 0 && (n.geometries = t), r.length > 0 && (n.materials = r), i.length > 0 && (n.textures = i), o.length > 0 && (n.images = o), s.length > 0 && (n.shapes = s), c.length > 0 && (n.skeletons = c), l.length > 0 && (n.animations = l), u.length > 0 && (n.nodes = u);
		}
		return n.object = r, n;
		function a(e) {
			let t = [];
			for (let n in e) {
				let r = e[n];
				delete r.metadata, t.push(r);
			}
			return t;
		}
	}
	clone(e) {
		return new this.constructor().copy(this, e);
	}
	copy(e, t = !0) {
		if (this.name = e.name, this.up.copy(e.up), this.position.copy(e.position), this.rotation.order = e.rotation.order, this.quaternion.copy(e.quaternion), this.scale.copy(e.scale), this.matrix.copy(e.matrix), this.matrixWorld.copy(e.matrixWorld), this.matrixAutoUpdate = e.matrixAutoUpdate, this.matrixWorldAutoUpdate = e.matrixWorldAutoUpdate, this.matrixWorldNeedsUpdate = e.matrixWorldNeedsUpdate, this.layers.mask = e.layers.mask, this.visible = e.visible, this.castShadow = e.castShadow, this.receiveShadow = e.receiveShadow, this.frustumCulled = e.frustumCulled, this.renderOrder = e.renderOrder, this.animations = e.animations.slice(), this.userData = JSON.parse(JSON.stringify(e.userData)), t === !0) for (let t = 0; t < e.children.length; t++) {
			let n = e.children[t];
			this.add(n.clone());
		}
		return this;
	}
};
Ae.DEFAULT_UP = /*@__PURE__*/ new k(0, 1, 0), Ae.DEFAULT_MATRIX_AUTO_UPDATE = !0, Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = !0;
var je = {
	aliceblue: 15792383,
	antiquewhite: 16444375,
	aqua: 65535,
	aquamarine: 8388564,
	azure: 15794175,
	beige: 16119260,
	bisque: 16770244,
	black: 0,
	blanchedalmond: 16772045,
	blue: 255,
	blueviolet: 9055202,
	brown: 10824234,
	burlywood: 14596231,
	cadetblue: 6266528,
	chartreuse: 8388352,
	chocolate: 13789470,
	coral: 16744272,
	cornflowerblue: 6591981,
	cornsilk: 16775388,
	crimson: 14423100,
	cyan: 65535,
	darkblue: 139,
	darkcyan: 35723,
	darkgoldenrod: 12092939,
	darkgray: 11119017,
	darkgreen: 25600,
	darkgrey: 11119017,
	darkkhaki: 12433259,
	darkmagenta: 9109643,
	darkolivegreen: 5597999,
	darkorange: 16747520,
	darkorchid: 10040012,
	darkred: 9109504,
	darksalmon: 15308410,
	darkseagreen: 9419919,
	darkslateblue: 4734347,
	darkslategray: 3100495,
	darkslategrey: 3100495,
	darkturquoise: 52945,
	darkviolet: 9699539,
	deeppink: 16716947,
	deepskyblue: 49151,
	dimgray: 6908265,
	dimgrey: 6908265,
	dodgerblue: 2003199,
	firebrick: 11674146,
	floralwhite: 16775920,
	forestgreen: 2263842,
	fuchsia: 16711935,
	gainsboro: 14474460,
	ghostwhite: 16316671,
	gold: 16766720,
	goldenrod: 14329120,
	gray: 8421504,
	green: 32768,
	greenyellow: 11403055,
	grey: 8421504,
	honeydew: 15794160,
	hotpink: 16738740,
	indianred: 13458524,
	indigo: 4915330,
	ivory: 16777200,
	khaki: 15787660,
	lavender: 15132410,
	lavenderblush: 16773365,
	lawngreen: 8190976,
	lemonchiffon: 16775885,
	lightblue: 11393254,
	lightcoral: 15761536,
	lightcyan: 14745599,
	lightgoldenrodyellow: 16448210,
	lightgray: 13882323,
	lightgreen: 9498256,
	lightgrey: 13882323,
	lightpink: 16758465,
	lightsalmon: 16752762,
	lightseagreen: 2142890,
	lightskyblue: 8900346,
	lightslategray: 7833753,
	lightslategrey: 7833753,
	lightsteelblue: 11584734,
	lightyellow: 16777184,
	lime: 65280,
	limegreen: 3329330,
	linen: 16445670,
	magenta: 16711935,
	maroon: 8388608,
	mediumaquamarine: 6737322,
	mediumblue: 205,
	mediumorchid: 12211667,
	mediumpurple: 9662683,
	mediumseagreen: 3978097,
	mediumslateblue: 8087790,
	mediumspringgreen: 64154,
	mediumturquoise: 4772300,
	mediumvioletred: 13047173,
	midnightblue: 1644912,
	mintcream: 16121850,
	mistyrose: 16770273,
	moccasin: 16770229,
	navajowhite: 16768685,
	navy: 128,
	oldlace: 16643558,
	olive: 8421376,
	olivedrab: 7048739,
	orange: 16753920,
	orangered: 16729344,
	orchid: 14315734,
	palegoldenrod: 15657130,
	palegreen: 10025880,
	paleturquoise: 11529966,
	palevioletred: 14381203,
	papayawhip: 16773077,
	peachpuff: 16767673,
	peru: 13468991,
	pink: 16761035,
	plum: 14524637,
	powderblue: 11591910,
	purple: 8388736,
	rebeccapurple: 6697881,
	red: 16711680,
	rosybrown: 12357519,
	royalblue: 4286945,
	saddlebrown: 9127187,
	salmon: 16416882,
	sandybrown: 16032864,
	seagreen: 3050327,
	seashell: 16774638,
	sienna: 10506797,
	silver: 12632256,
	skyblue: 8900331,
	slateblue: 6970061,
	slategray: 7372944,
	slategrey: 7372944,
	snow: 16775930,
	springgreen: 65407,
	steelblue: 4620980,
	tan: 13808780,
	teal: 32896,
	thistle: 14204888,
	tomato: 16737095,
	turquoise: 4251856,
	violet: 15631086,
	wheat: 16113331,
	white: 16777215,
	whitesmoke: 16119285,
	yellow: 16776960,
	yellowgreen: 10145074
}, Me = {
	h: 0,
	s: 0,
	l: 0
}, Ne = {
	h: 0,
	s: 0,
	l: 0
};
function Pe(e, t, n) {
	return n < 0 && (n += 1), n > 1 && --n, n < 1 / 6 ? e + (t - e) * 6 * n : n < 1 / 2 ? t : n < 2 / 3 ? e + (t - e) * 6 * (2 / 3 - n) : e;
}
var Fe = class {
	constructor(e, t, n) {
		return this.isColor = !0, this.r = 1, this.g = 1, this.b = 1, this.set(e, t, n);
	}
	set(e, t, n) {
		if (t === void 0 && n === void 0) {
			let t = e;
			t && t.isColor ? this.copy(t) : typeof t == "number" ? this.setHex(t) : typeof t == "string" && this.setStyle(t);
		} else this.setRGB(e, t, n);
		return this;
	}
	setScalar(e) {
		return this.r = e, this.g = e, this.b = e, this;
	}
	setHex(e, t = _) {
		return e = Math.floor(e), this.r = (e >> 16 & 255) / 255, this.g = (e >> 8 & 255) / 255, this.b = (e & 255) / 255, R.colorSpaceToWorking(this, t), this;
	}
	setRGB(e, t, n, r = R.workingColorSpace) {
		return this.r = e, this.g = t, this.b = n, R.colorSpaceToWorking(this, r), this;
	}
	setHSL(e, t, n, r = R.workingColorSpace) {
		if (e = T(e, 1), t = w(t, 0, 1), n = w(n, 0, 1), t === 0) this.r = this.g = this.b = n;
		else {
			let r = n <= .5 ? n * (1 + t) : n + t - n * t, i = 2 * n - r;
			this.r = Pe(i, r, e + 1 / 3), this.g = Pe(i, r, e), this.b = Pe(i, r, e - 1 / 3);
		}
		return R.colorSpaceToWorking(this, r), this;
	}
	setStyle(e, t = _) {
		function n(t) {
			t !== void 0 && parseFloat(t) < 1 && console.warn("THREE.Color: Alpha component of " + e + " will be ignored.");
		}
		let r;
		if (r = /^(\w+)\(([^\)]*)\)/.exec(e)) {
			let i, a = r[1], o = r[2];
			switch (a) {
				case "rgb":
				case "rgba":
					if (i = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o)) return n(i[4]), this.setRGB(Math.min(255, parseInt(i[1], 10)) / 255, Math.min(255, parseInt(i[2], 10)) / 255, Math.min(255, parseInt(i[3], 10)) / 255, t);
					if (i = /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o)) return n(i[4]), this.setRGB(Math.min(100, parseInt(i[1], 10)) / 100, Math.min(100, parseInt(i[2], 10)) / 100, Math.min(100, parseInt(i[3], 10)) / 100, t);
					break;
				case "hsl":
				case "hsla":
					if (i = /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o)) return n(i[4]), this.setHSL(parseFloat(i[1]) / 360, parseFloat(i[2]) / 100, parseFloat(i[3]) / 100, t);
					break;
				default: console.warn("THREE.Color: Unknown color model " + e);
			}
		} else if (r = /^\#([A-Fa-f\d]+)$/.exec(e)) {
			let n = r[1], i = n.length;
			if (i === 3) return this.setRGB(parseInt(n.charAt(0), 16) / 15, parseInt(n.charAt(1), 16) / 15, parseInt(n.charAt(2), 16) / 15, t);
			if (i === 6) return this.setHex(parseInt(n, 16), t);
			console.warn("THREE.Color: Invalid hex color " + e);
		} else if (e && e.length > 0) return this.setColorName(e, t);
		return this;
	}
	setColorName(e, t = _) {
		let n = je[e.toLowerCase()];
		return n === void 0 ? console.warn("THREE.Color: Unknown color " + e) : this.setHex(n, t), this;
	}
	clone() {
		return new this.constructor(this.r, this.g, this.b);
	}
	copy(e) {
		return this.r = e.r, this.g = e.g, this.b = e.b, this;
	}
	copySRGBToLinear(e) {
		return this.r = z(e.r), this.g = z(e.g), this.b = z(e.b), this;
	}
	copyLinearToSRGB(e) {
		return this.r = B(e.r), this.g = B(e.g), this.b = B(e.b), this;
	}
	convertSRGBToLinear() {
		return this.copySRGBToLinear(this), this;
	}
	convertLinearToSRGB() {
		return this.copyLinearToSRGB(this), this;
	}
	getHex(e = _) {
		return R.workingToColorSpace(J.copy(this), e), Math.round(w(J.r * 255, 0, 255)) * 65536 + Math.round(w(J.g * 255, 0, 255)) * 256 + Math.round(w(J.b * 255, 0, 255));
	}
	getHexString(e = _) {
		return ("000000" + this.getHex(e).toString(16)).slice(-6);
	}
	getHSL(e, t = R.workingColorSpace) {
		R.workingToColorSpace(J.copy(this), t);
		let n = J.r, r = J.g, i = J.b, a = Math.max(n, r, i), o = Math.min(n, r, i), s, c, l = (o + a) / 2;
		if (o === a) s = 0, c = 0;
		else {
			let e = a - o;
			switch (c = l <= .5 ? e / (a + o) : e / (2 - a - o), a) {
				case n:
					s = (r - i) / e + (r < i ? 6 : 0);
					break;
				case r:
					s = (i - n) / e + 2;
					break;
				case i: s = (n - r) / e + 4;
			}
			s /= 6;
		}
		return e.h = s, e.s = c, e.l = l, e;
	}
	getRGB(e, t = R.workingColorSpace) {
		return R.workingToColorSpace(J.copy(this), t), e.r = J.r, e.g = J.g, e.b = J.b, e;
	}
	getStyle(e = _) {
		R.workingToColorSpace(J.copy(this), e);
		let t = J.r, n = J.g, r = J.b;
		return e === "srgb" ? `rgb(${Math.round(t * 255)},${Math.round(n * 255)},${Math.round(r * 255)})` : `color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`;
	}
	offsetHSL(e, t, n) {
		return this.getHSL(Me), this.setHSL(Me.h + e, Me.s + t, Me.l + n);
	}
	add(e) {
		return this.r += e.r, this.g += e.g, this.b += e.b, this;
	}
	addColors(e, t) {
		return this.r = e.r + t.r, this.g = e.g + t.g, this.b = e.b + t.b, this;
	}
	addScalar(e) {
		return this.r += e, this.g += e, this.b += e, this;
	}
	sub(e) {
		return this.r = Math.max(0, this.r - e.r), this.g = Math.max(0, this.g - e.g), this.b = Math.max(0, this.b - e.b), this;
	}
	multiply(e) {
		return this.r *= e.r, this.g *= e.g, this.b *= e.b, this;
	}
	multiplyScalar(e) {
		return this.r *= e, this.g *= e, this.b *= e, this;
	}
	lerp(e, t) {
		return this.r += (e.r - this.r) * t, this.g += (e.g - this.g) * t, this.b += (e.b - this.b) * t, this;
	}
	lerpColors(e, t, n) {
		return this.r = e.r + (t.r - e.r) * n, this.g = e.g + (t.g - e.g) * n, this.b = e.b + (t.b - e.b) * n, this;
	}
	lerpHSL(e, t) {
		this.getHSL(Me), e.getHSL(Ne);
		let n = E(Me.h, Ne.h, t), r = E(Me.s, Ne.s, t), i = E(Me.l, Ne.l, t);
		return this.setHSL(n, r, i), this;
	}
	setFromVector3(e) {
		return this.r = e.x, this.g = e.y, this.b = e.z, this;
	}
	applyMatrix3(e) {
		let t = this.r, n = this.g, r = this.b, i = e.elements;
		return this.r = i[0] * t + i[3] * n + i[6] * r, this.g = i[1] * t + i[4] * n + i[7] * r, this.b = i[2] * t + i[5] * n + i[8] * r, this;
	}
	equals(e) {
		return e.r === this.r && e.g === this.g && e.b === this.b;
	}
	fromArray(e, t = 0) {
		return this.r = e[t], this.g = e[t + 1], this.b = e[t + 2], this;
	}
	toArray(e = [], t = 0) {
		return e[t] = this.r, e[t + 1] = this.g, e[t + 2] = this.b, e;
	}
	fromBufferAttribute(e, t) {
		return this.r = e.getX(t), this.g = e.getY(t), this.b = e.getZ(t), this;
	}
	toJSON() {
		return this.getHex();
	}
	*[Symbol.iterator]() {
		yield this.r, yield this.g, yield this.b;
	}
}, J = /*@__PURE__*/ new Fe();
Fe.NAMES = je;
var Ie = /*@__PURE__*/ Le();
function Le() {
	let e = /* @__PURE__ */ new ArrayBuffer(4), t = new Float32Array(e), n = new Uint32Array(e), r = /* @__PURE__ */ new Uint32Array(512), i = /* @__PURE__ */ new Uint32Array(512);
	for (let e = 0; e < 256; ++e) {
		let t = e - 127;
		t < -27 ? (r[e] = 0, r[e | 256] = 32768, i[e] = 24, i[e | 256] = 24) : t < -14 ? (r[e] = 1024 >> -t - 14, r[e | 256] = 1024 >> -t - 14 | 32768, i[e] = -t - 1, i[e | 256] = -t - 1) : t <= 15 ? (r[e] = t + 15 << 10, r[e | 256] = t + 15 << 10 | 32768, i[e] = 13, i[e | 256] = 13) : t < 128 ? (r[e] = 31744, r[e | 256] = 64512, i[e] = 24, i[e | 256] = 24) : (r[e] = 31744, r[e | 256] = 64512, i[e] = 13, i[e | 256] = 13);
	}
	let a = /* @__PURE__ */ new Uint32Array(2048), o = /* @__PURE__ */ new Uint32Array(64), s = /* @__PURE__ */ new Uint32Array(64);
	for (let e = 1; e < 1024; ++e) {
		let t = e << 13, n = 0;
		for (; !(t & 8388608);) t <<= 1, n -= 8388608;
		t &= -8388609, n += 947912704, a[e] = t | n;
	}
	for (let e = 1024; e < 2048; ++e) a[e] = 939524096 + (e - 1024 << 13);
	for (let e = 1; e < 31; ++e) o[e] = e << 23;
	o[31] = 1199570944, o[32] = 2147483648;
	for (let e = 33; e < 63; ++e) o[e] = 2147483648 + (e - 32 << 23);
	o[63] = 3347054592;
	for (let e = 1; e < 64; ++e) e !== 32 && (s[e] = 1024);
	return {
		floatView: t,
		uint32View: n,
		baseTable: r,
		shiftTable: i,
		mantissaTable: a,
		exponentTable: o,
		offsetTable: s
	};
}
function Re(e) {
	Math.abs(e) > 65504 && console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."), e = w(e, -65504, 65504), Ie.floatView[0] = e;
	let t = Ie.uint32View[0], n = t >> 23 & 511;
	return Ie.baseTable[n] + ((t & 8388607) >> Ie.shiftTable[n]);
}
function ze(e) {
	let t = e >> 10;
	return Ie.uint32View[0] = Ie.mantissaTable[Ie.offsetTable[t] + (e & 1023)] + Ie.exponentTable[t], Ie.floatView[0];
}
var Be = class {
	static toHalfFloat(e) {
		return Re(e);
	}
	static fromHalfFloat(e) {
		return ze(e);
	}
}, Ve = class extends ce {
	constructor(e = null, t = 1, n = 1, i, a, o, s, c, l = r, u = r, d, f) {
		super(null, o, s, c, l, u, i, a, d, f), this.isDataTexture = !0, this.image = {
			data: e,
			width: t,
			height: n
		}, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
	}
};
function He(e, t) {
	return !e || e.constructor === t ? e : typeof t.BYTES_PER_ELEMENT == "number" ? new t(e) : Array.prototype.slice.call(e);
}
function Ue(e) {
	return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
var We = class {
	constructor(e, t, n, r) {
		this.parameterPositions = e, this._cachedIndex = 0, this.resultBuffer = r === void 0 ? new t.constructor(n) : r, this.sampleValues = t, this.valueSize = n, this.settings = null, this.DefaultSettings_ = {};
	}
	evaluate(e) {
		let t = this.parameterPositions, n = this._cachedIndex, r = t[n], i = t[n - 1];
		validate_interval: {
			seek: {
				let a;
				linear_scan: {
					forward_scan: if (!(e < r)) {
						for (let a = n + 2;;) {
							if (r === void 0) {
								if (e < i) break forward_scan;
								return n = t.length, this._cachedIndex = n, this.copySampleValue_(n - 1);
							}
							if (n === a) break;
							if (i = r, r = t[++n], e < r) break seek;
						}
						a = t.length;
						break linear_scan;
					}
					if (!(e >= i)) {
						let o = t[1];
						e < o && (n = 2, i = o);
						for (let a = n - 2;;) {
							if (i === void 0) return this._cachedIndex = 0, this.copySampleValue_(0);
							if (n === a) break;
							if (r = i, i = t[--n - 1], e >= i) break seek;
						}
						a = n, n = 0;
						break linear_scan;
					}
					break validate_interval;
				}
				for (; n < a;) {
					let r = n + a >>> 1;
					e < t[r] ? a = r : n = r + 1;
				}
				if (r = t[n], i = t[n - 1], i === void 0) return this._cachedIndex = 0, this.copySampleValue_(0);
				if (r === void 0) return n = t.length, this._cachedIndex = n, this.copySampleValue_(n - 1);
			}
			this._cachedIndex = n, this.intervalChanged_(n, i, r);
		}
		return this.interpolate_(n, i, e, r);
	}
	getSettings_() {
		return this.settings || this.DefaultSettings_;
	}
	copySampleValue_(e) {
		let t = this.resultBuffer, n = this.sampleValues, r = this.valueSize, i = e * r;
		for (let e = 0; e !== r; ++e) t[e] = n[i + e];
		return t;
	}
	interpolate_() {
		throw Error("call to abstract method");
	}
	intervalChanged_() {}
}, Ge = class extends We {
	constructor(e, t, n, r) {
		super(e, t, n, r), this._weightPrev = -0, this._offsetPrev = -0, this._weightNext = -0, this._offsetNext = -0, this.DefaultSettings_ = {
			endingStart: m,
			endingEnd: m
		};
	}
	intervalChanged_(e, t, n) {
		let r = this.parameterPositions, i = e - 2, a = e + 1, o = r[i], s = r[a];
		if (o === void 0) switch (this.getSettings_().endingStart) {
			case h:
				i = e, o = 2 * t - n;
				break;
			case g:
				i = r.length - 2, o = t + r[i] - r[i + 1];
				break;
			default: i = e, o = n;
		}
		if (s === void 0) switch (this.getSettings_().endingEnd) {
			case h:
				a = e, s = 2 * n - t;
				break;
			case g:
				a = 1, s = n + r[1] - r[0];
				break;
			default: a = e - 1, s = t;
		}
		let c = (n - t) * .5, l = this.valueSize;
		this._weightPrev = c / (t - o), this._weightNext = c / (s - n), this._offsetPrev = i * l, this._offsetNext = a * l;
	}
	interpolate_(e, t, n, r) {
		let i = this.resultBuffer, a = this.sampleValues, o = this.valueSize, s = e * o, c = s - o, l = this._offsetPrev, u = this._offsetNext, d = this._weightPrev, f = this._weightNext, p = (n - t) / (r - t), m = p * p, h = m * p, g = -d * h + 2 * d * m - d * p, _ = (1 + d) * h + (-1.5 - 2 * d) * m + (-.5 + d) * p + 1, v = (-1 - f) * h + (1.5 + f) * m + .5 * p, y = f * h - f * m;
		for (let e = 0; e !== o; ++e) i[e] = g * a[l + e] + _ * a[c + e] + v * a[s + e] + y * a[u + e];
		return i;
	}
}, Ke = class extends We {
	constructor(e, t, n, r) {
		super(e, t, n, r);
	}
	interpolate_(e, t, n, r) {
		let i = this.resultBuffer, a = this.sampleValues, o = this.valueSize, s = e * o, c = s - o, l = (n - t) / (r - t), u = 1 - l;
		for (let e = 0; e !== o; ++e) i[e] = a[c + e] * u + a[s + e] * l;
		return i;
	}
}, qe = class extends We {
	constructor(e, t, n, r) {
		super(e, t, n, r);
	}
	interpolate_(e) {
		return this.copySampleValue_(e - 1);
	}
}, Je = class {
	constructor(e, t, n, r) {
		if (e === void 0) throw Error("THREE.KeyframeTrack: track name is undefined");
		if (t === void 0 || t.length === 0) throw Error("THREE.KeyframeTrack: no keyframes in track named " + e);
		this.name = e, this.times = He(t, this.TimeBufferType), this.values = He(n, this.ValueBufferType), this.setInterpolation(r || this.DefaultInterpolation);
	}
	static toJSON(e) {
		let t = e.constructor, n;
		if (t.toJSON !== this.toJSON) n = t.toJSON(e);
		else {
			n = {
				name: e.name,
				times: He(e.times, Array),
				values: He(e.values, Array)
			};
			let t = e.getInterpolation();
			t !== e.DefaultInterpolation && (n.interpolation = t);
		}
		return n.type = e.ValueTypeName, n;
	}
	InterpolantFactoryMethodDiscrete(e) {
		return new qe(this.times, this.values, this.getValueSize(), e);
	}
	InterpolantFactoryMethodLinear(e) {
		return new Ke(this.times, this.values, this.getValueSize(), e);
	}
	InterpolantFactoryMethodSmooth(e) {
		return new Ge(this.times, this.values, this.getValueSize(), e);
	}
	setInterpolation(e) {
		let t;
		switch (e) {
			case d:
				t = this.InterpolantFactoryMethodDiscrete;
				break;
			case f:
				t = this.InterpolantFactoryMethodLinear;
				break;
			case p: t = this.InterpolantFactoryMethodSmooth;
		}
		if (t === void 0) {
			let t = "unsupported interpolation for " + this.ValueTypeName + " keyframe track named " + this.name;
			if (this.createInterpolant === void 0) {
				if (e !== this.DefaultInterpolation) this.setInterpolation(this.DefaultInterpolation);
				else throw Error(t);
			}
			return console.warn("THREE.KeyframeTrack:", t), this;
		}
		return this.createInterpolant = t, this;
	}
	getInterpolation() {
		switch (this.createInterpolant) {
			case this.InterpolantFactoryMethodDiscrete: return d;
			case this.InterpolantFactoryMethodLinear: return f;
			case this.InterpolantFactoryMethodSmooth: return p;
		}
	}
	getValueSize() {
		return this.values.length / this.times.length;
	}
	shift(e) {
		if (e !== 0) {
			let t = this.times;
			for (let n = 0, r = t.length; n !== r; ++n) t[n] += e;
		}
		return this;
	}
	scale(e) {
		if (e !== 1) {
			let t = this.times;
			for (let n = 0, r = t.length; n !== r; ++n) t[n] *= e;
		}
		return this;
	}
	trim(e, t) {
		let n = this.times, r = n.length, i = 0, a = r - 1;
		for (; i !== r && n[i] < e;) ++i;
		for (; a !== -1 && n[a] > t;) --a;
		if (++a, i !== 0 || a !== r) {
			i >= a && (a = Math.max(a, 1), i = a - 1);
			let e = this.getValueSize();
			this.times = n.slice(i, a), this.values = this.values.slice(i * e, a * e);
		}
		return this;
	}
	validate() {
		let e = !0, t = this.getValueSize();
		t - Math.floor(t) !== 0 && (console.error("THREE.KeyframeTrack: Invalid value size in track.", this), e = !1);
		let n = this.times, r = this.values, i = n.length;
		i === 0 && (console.error("THREE.KeyframeTrack: Track is empty.", this), e = !1);
		let a = null;
		for (let t = 0; t !== i; t++) {
			let r = n[t];
			if (typeof r == "number" && isNaN(r)) {
				console.error("THREE.KeyframeTrack: Time is not a valid number.", this, t, r), e = !1;
				break;
			}
			if (a !== null && a > r) {
				console.error("THREE.KeyframeTrack: Out of order keys.", this, t, r, a), e = !1;
				break;
			}
			a = r;
		}
		if (r !== void 0 && Ue(r)) for (let t = 0, n = r.length; t !== n; ++t) {
			let n = r[t];
			if (isNaN(n)) {
				console.error("THREE.KeyframeTrack: Value is not a valid number.", this, t, n), e = !1;
				break;
			}
		}
		return e;
	}
	optimize() {
		let e = this.times.slice(), t = this.values.slice(), n = this.getValueSize(), r = this.getInterpolation() === p, i = e.length - 1, a = 1;
		for (let o = 1; o < i; ++o) {
			let i = !1, s = e[o];
			if (s !== e[o + 1] && (o !== 1 || s !== e[0])) {
				if (r) i = !0;
				else {
					let e = o * n, r = e - n, a = e + n;
					for (let o = 0; o !== n; ++o) {
						let n = t[e + o];
						if (n !== t[r + o] || n !== t[a + o]) {
							i = !0;
							break;
						}
					}
				}
			}
			if (i) {
				if (o !== a) {
					e[a] = e[o];
					let r = o * n, i = a * n;
					for (let e = 0; e !== n; ++e) t[i + e] = t[r + e];
				}
				++a;
			}
		}
		if (i > 0) {
			e[a] = e[i];
			for (let e = i * n, r = a * n, o = 0; o !== n; ++o) t[r + o] = t[e + o];
			++a;
		}
		return a === e.length ? (this.times = e, this.values = t) : (this.times = e.slice(0, a), this.values = t.slice(0, a * n)), this;
	}
	clone() {
		let e = this.times.slice(), t = this.values.slice(), n = this.constructor, r = new n(this.name, e, t);
		return r.createInterpolant = this.createInterpolant, r;
	}
};
Je.prototype.ValueTypeName = "", Je.prototype.TimeBufferType = Float32Array, Je.prototype.ValueBufferType = Float32Array, Je.prototype.DefaultInterpolation = f;
var Ye = class extends Je {
	constructor(e, t, n) {
		super(e, t, n);
	}
};
Ye.prototype.ValueTypeName = "bool", Ye.prototype.ValueBufferType = Array, Ye.prototype.DefaultInterpolation = d, Ye.prototype.InterpolantFactoryMethodLinear = void 0, Ye.prototype.InterpolantFactoryMethodSmooth = void 0;
var Xe = class extends Je {
	constructor(e, t, n, r) {
		super(e, t, n, r);
	}
};
Xe.prototype.ValueTypeName = "color";
var Ze = class extends Je {
	constructor(e, t, n, r) {
		super(e, t, n, r);
	}
};
Ze.prototype.ValueTypeName = "number";
var Qe = class extends We {
	constructor(e, t, n, r) {
		super(e, t, n, r);
	}
	interpolate_(e, t, n, r) {
		let i = this.resultBuffer, a = this.sampleValues, o = this.valueSize, s = (n - t) / (r - t), c = e * o;
		for (let e = c + o; c !== e; c += 4) O.slerpFlat(i, 0, a, c - o, a, c, s);
		return i;
	}
}, $e = class extends Je {
	constructor(e, t, n, r) {
		super(e, t, n, r);
	}
	InterpolantFactoryMethodLinear(e) {
		return new Qe(this.times, this.values, this.getValueSize(), e);
	}
};
$e.prototype.ValueTypeName = "quaternion", $e.prototype.InterpolantFactoryMethodSmooth = void 0;
var et = class extends Je {
	constructor(e, t, n) {
		super(e, t, n);
	}
};
et.prototype.ValueTypeName = "string", et.prototype.ValueBufferType = Array, et.prototype.DefaultInterpolation = d, et.prototype.InterpolantFactoryMethodLinear = void 0, et.prototype.InterpolantFactoryMethodSmooth = void 0;
var tt = class extends Je {
	constructor(e, t, n, r) {
		super(e, t, n, r);
	}
};
tt.prototype.ValueTypeName = "vector";
var nt = {
	enabled: !1,
	files: {},
	add: function(e, t) {
		this.enabled !== !1 && (this.files[e] = t);
	},
	get: function(e) {
		if (this.enabled !== !1) return this.files[e];
	},
	remove: function(e) {
		delete this.files[e];
	},
	clear: function() {
		this.files = {};
	}
}, rt = /*@__PURE__*/ new class {
	constructor(e, t, n) {
		let r = this, i = !1, a = 0, o = 0, s, c = [];
		this.onStart = void 0, this.onLoad = e, this.onProgress = t, this.onError = n, this.abortController = new AbortController(), this.itemStart = function(e) {
			o++, i === !1 && r.onStart !== void 0 && r.onStart(e, a, o), i = !0;
		}, this.itemEnd = function(e) {
			a++, r.onProgress !== void 0 && r.onProgress(e, a, o), a === o && (i = !1, r.onLoad !== void 0 && r.onLoad());
		}, this.itemError = function(e) {
			r.onError !== void 0 && r.onError(e);
		}, this.resolveURL = function(e) {
			return s ? s(e) : e;
		}, this.setURLModifier = function(e) {
			return s = e, this;
		}, this.addHandler = function(e, t) {
			return c.push(e, t), this;
		}, this.removeHandler = function(e) {
			let t = c.indexOf(e);
			return t !== -1 && c.splice(t, 2), this;
		}, this.getHandler = function(e) {
			for (let t = 0, n = c.length; t < n; t += 2) {
				let n = c[t], r = c[t + 1];
				if (n.global && (n.lastIndex = 0), n.test(e)) return r;
			}
			return null;
		}, this.abort = function() {
			return this.abortController.abort(), this.abortController = new AbortController(), this;
		};
	}
}(), it = class {
	constructor(e) {
		this.manager = e === void 0 ? rt : e, this.crossOrigin = "anonymous", this.withCredentials = !1, this.path = "", this.resourcePath = "", this.requestHeader = {};
	}
	load() {}
	loadAsync(e, t) {
		let n = this;
		return new Promise(function(r, i) {
			n.load(e, r, t, i);
		});
	}
	parse() {}
	setCrossOrigin(e) {
		return this.crossOrigin = e, this;
	}
	setWithCredentials(e) {
		return this.withCredentials = e, this;
	}
	setPath(e) {
		return this.path = e, this;
	}
	setResourcePath(e) {
		return this.resourcePath = e, this;
	}
	setRequestHeader(e) {
		return this.requestHeader = e, this;
	}
	abort() {
		return this;
	}
};
it.DEFAULT_MATERIAL_NAME = "__DEFAULT";
var at = {}, ot = class extends Error {
	constructor(e, t) {
		super(e), this.response = t;
	}
}, st = class extends it {
	constructor(e) {
		super(e), this.mimeType = "", this.responseType = "", this._abortController = new AbortController();
	}
	load(e, t, n, r) {
		e === void 0 && (e = ""), this.path !== void 0 && (e = this.path + e), e = this.manager.resolveURL(e);
		let i = nt.get(`file:${e}`);
		if (i !== void 0) return this.manager.itemStart(e), setTimeout(() => {
			t && t(i), this.manager.itemEnd(e);
		}, 0), i;
		if (at[e] !== void 0) {
			at[e].push({
				onLoad: t,
				onProgress: n,
				onError: r
			});
			return;
		}
		at[e] = [], at[e].push({
			onLoad: t,
			onProgress: n,
			onError: r
		});
		let a = new Request(e, {
			headers: new Headers(this.requestHeader),
			credentials: this.withCredentials ? "include" : "same-origin",
			signal: typeof AbortSignal.any == "function" ? AbortSignal.any([this._abortController.signal, this.manager.abortController.signal]) : this._abortController.signal
		}), o = this.mimeType, s = this.responseType;
		fetch(a).then((t) => {
			if (t.status === 200 || t.status === 0) {
				if (t.status === 0 && console.warn("THREE.FileLoader: HTTP Status 0 received."), typeof ReadableStream > "u" || t.body === void 0 || t.body.getReader === void 0) return t;
				let n = at[e], r = t.body.getReader(), i = t.headers.get("X-File-Size") || t.headers.get("Content-Length"), a = i ? parseInt(i) : 0, o = a !== 0, s = 0, c = new ReadableStream({ start(e) {
					t();
					function t() {
						r.read().then(({ done: r, value: i }) => {
							if (r) e.close();
							else {
								s += i.byteLength;
								let r = new ProgressEvent("progress", {
									lengthComputable: o,
									loaded: s,
									total: a
								});
								for (let e = 0, t = n.length; e < t; e++) {
									let t = n[e];
									t.onProgress && t.onProgress(r);
								}
								e.enqueue(i), t();
							}
						}, (t) => {
							e.error(t);
						});
					}
				} });
				return new Response(c);
			}
			throw new ot(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`, t);
		}).then((e) => {
			switch (s) {
				case "arraybuffer": return e.arrayBuffer();
				case "blob": return e.blob();
				case "document": return e.text().then((e) => new DOMParser().parseFromString(e, o));
				case "json": return e.json();
				default:
					if (o === "") return e.text();
					{
						let t = /charset="?([^;"\s]*)"?/i.exec(o), n = t && t[1] ? t[1].toLowerCase() : void 0, r = new TextDecoder(n);
						return e.arrayBuffer().then((e) => r.decode(e));
					}
			}
		}).then((t) => {
			nt.add(`file:${e}`, t);
			let n = at[e];
			delete at[e];
			for (let e = 0, r = n.length; e < r; e++) {
				let r = n[e];
				r.onLoad && r.onLoad(t);
			}
		}).catch((t) => {
			let n = at[e];
			if (n === void 0) throw this.manager.itemError(e), t;
			delete at[e];
			for (let e = 0, r = n.length; e < r; e++) {
				let r = n[e];
				r.onError && r.onError(t);
			}
			this.manager.itemError(e);
		}).finally(() => {
			this.manager.itemEnd(e);
		}), this.manager.itemStart(e);
	}
	setResponseType(e) {
		return this.responseType = e, this;
	}
	setMimeType(e) {
		return this.mimeType = e, this;
	}
	abort() {
		return this._abortController.abort(), this._abortController = new AbortController(), this;
	}
}, ct = class extends it {
	constructor(e) {
		super(e);
	}
	load(e, n, r, o) {
		let s = this, c = new Ve(), l = new st(this.manager);
		return l.setResponseType("arraybuffer"), l.setRequestHeader(this.requestHeader), l.setPath(this.path), l.setWithCredentials(s.withCredentials), l.load(e, function(e) {
			let r;
			try {
				r = s.parse(e);
			} catch (e) {
				if (o !== void 0) o(e);
				else {
					console.error(e);
					return;
				}
			}
			r.image === void 0 ? r.data !== void 0 && (c.image.width = r.width, c.image.height = r.height, c.image.data = r.data) : c.image = r.image, c.wrapS = r.wrapS === void 0 ? t : r.wrapS, c.wrapT = r.wrapT === void 0 ? t : r.wrapT, c.magFilter = r.magFilter === void 0 ? i : r.magFilter, c.minFilter = r.minFilter === void 0 ? i : r.minFilter, c.anisotropy = r.anisotropy === void 0 ? 1 : r.anisotropy, r.colorSpace !== void 0 && (c.colorSpace = r.colorSpace), r.flipY !== void 0 && (c.flipY = r.flipY), r.format !== void 0 && (c.format = r.format), r.type !== void 0 && (c.type = r.type), r.mipmaps !== void 0 && (c.mipmaps = r.mipmaps, c.minFilter = a), r.mipmapCount === 1 && (c.minFilter = i), r.generateMipmaps !== void 0 && (c.generateMipmaps = r.generateMipmaps), c.needsUpdate = !0, n && n(c, r);
		}, r, o), c;
	}
}, lt = "\\[\\]\\.:\\/", ut = /* @__PURE__ */ RegExp("[\\[\\]\\.:\\/]", "g"), dt = "[^\\[\\]\\.:\\/]", ft = "[^" + lt.replace("\\.", "") + "]", pt = /*@__PURE__*/ "((?:WC+[\\/:])*)".replace("WC", dt), mt = /*@__PURE__*/ "(WCOD+)?".replace("WCOD", ft), ht = /*@__PURE__*/ "(?:\\.(WC+)(?:\\[(.+)\\])?)?".replace("WC", dt), gt = /*@__PURE__*/ "\\.(WC+)(?:\\[(.+)\\])?".replace("WC", dt), _t = RegExp("^" + pt + mt + ht + gt + "$"), vt = [
	"material",
	"materials",
	"bones",
	"map"
], yt = class {
	constructor(e, t, n) {
		let r = n || Y.parseTrackName(t);
		this._targetGroup = e, this._bindings = e.subscribe_(t, r);
	}
	getValue(e, t) {
		this.bind();
		let n = this._targetGroup.nCachedObjects_, r = this._bindings[n];
		r !== void 0 && r.getValue(e, t);
	}
	setValue(e, t) {
		let n = this._bindings;
		for (let r = this._targetGroup.nCachedObjects_, i = n.length; r !== i; ++r) n[r].setValue(e, t);
	}
	bind() {
		let e = this._bindings;
		for (let t = this._targetGroup.nCachedObjects_, n = e.length; t !== n; ++t) e[t].bind();
	}
	unbind() {
		let e = this._bindings;
		for (let t = this._targetGroup.nCachedObjects_, n = e.length; t !== n; ++t) e[t].unbind();
	}
}, Y = class e {
	constructor(t, n, r) {
		this.path = n, this.parsedPath = r || e.parseTrackName(n), this.node = e.findNode(t, this.parsedPath.nodeName), this.rootNode = t, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
	}
	static create(t, n, r) {
		return t && t.isAnimationObjectGroup ? new e.Composite(t, n, r) : new e(t, n, r);
	}
	static sanitizeNodeName(e) {
		return e.replace(/\s/g, "_").replace(ut, "");
	}
	static parseTrackName(e) {
		let t = _t.exec(e);
		if (t === null) throw Error("PropertyBinding: Cannot parse trackName: " + e);
		let n = {
			nodeName: t[2],
			objectName: t[3],
			objectIndex: t[4],
			propertyName: t[5],
			propertyIndex: t[6]
		}, r = n.nodeName && n.nodeName.lastIndexOf(".");
		if (r !== void 0 && r !== -1) {
			let e = n.nodeName.substring(r + 1);
			vt.indexOf(e) !== -1 && (n.nodeName = n.nodeName.substring(0, r), n.objectName = e);
		}
		if (n.propertyName === null || n.propertyName.length === 0) throw Error("PropertyBinding: can not parse propertyName from trackName: " + e);
		return n;
	}
	static findNode(e, t) {
		if (t === void 0 || t === "" || t === "." || t === -1 || t === e.name || t === e.uuid) return e;
		if (e.skeleton) {
			let n = e.skeleton.getBoneByName(t);
			if (n !== void 0) return n;
		}
		if (e.children) {
			let n = function(e) {
				for (let r = 0; r < e.length; r++) {
					let i = e[r];
					if (i.name === t || i.uuid === t) return i;
					let a = n(i.children);
					if (a) return a;
				}
				return null;
			}, r = n(e.children);
			if (r) return r;
		}
		return null;
	}
	_getValue_unavailable() {}
	_setValue_unavailable() {}
	_getValue_direct(e, t) {
		e[t] = this.targetObject[this.propertyName];
	}
	_getValue_array(e, t) {
		let n = this.resolvedProperty;
		for (let r = 0, i = n.length; r !== i; ++r) e[t++] = n[r];
	}
	_getValue_arrayElement(e, t) {
		e[t] = this.resolvedProperty[this.propertyIndex];
	}
	_getValue_toArray(e, t) {
		this.resolvedProperty.toArray(e, t);
	}
	_setValue_direct(e, t) {
		this.targetObject[this.propertyName] = e[t];
	}
	_setValue_direct_setNeedsUpdate(e, t) {
		this.targetObject[this.propertyName] = e[t], this.targetObject.needsUpdate = !0;
	}
	_setValue_direct_setMatrixWorldNeedsUpdate(e, t) {
		this.targetObject[this.propertyName] = e[t], this.targetObject.matrixWorldNeedsUpdate = !0;
	}
	_setValue_array(e, t) {
		let n = this.resolvedProperty;
		for (let r = 0, i = n.length; r !== i; ++r) n[r] = e[t++];
	}
	_setValue_array_setNeedsUpdate(e, t) {
		let n = this.resolvedProperty;
		for (let r = 0, i = n.length; r !== i; ++r) n[r] = e[t++];
		this.targetObject.needsUpdate = !0;
	}
	_setValue_array_setMatrixWorldNeedsUpdate(e, t) {
		let n = this.resolvedProperty;
		for (let r = 0, i = n.length; r !== i; ++r) n[r] = e[t++];
		this.targetObject.matrixWorldNeedsUpdate = !0;
	}
	_setValue_arrayElement(e, t) {
		this.resolvedProperty[this.propertyIndex] = e[t];
	}
	_setValue_arrayElement_setNeedsUpdate(e, t) {
		this.resolvedProperty[this.propertyIndex] = e[t], this.targetObject.needsUpdate = !0;
	}
	_setValue_arrayElement_setMatrixWorldNeedsUpdate(e, t) {
		this.resolvedProperty[this.propertyIndex] = e[t], this.targetObject.matrixWorldNeedsUpdate = !0;
	}
	_setValue_fromArray(e, t) {
		this.resolvedProperty.fromArray(e, t);
	}
	_setValue_fromArray_setNeedsUpdate(e, t) {
		this.resolvedProperty.fromArray(e, t), this.targetObject.needsUpdate = !0;
	}
	_setValue_fromArray_setMatrixWorldNeedsUpdate(e, t) {
		this.resolvedProperty.fromArray(e, t), this.targetObject.matrixWorldNeedsUpdate = !0;
	}
	_getValue_unbound(e, t) {
		this.bind(), this.getValue(e, t);
	}
	_setValue_unbound(e, t) {
		this.bind(), this.setValue(e, t);
	}
	bind() {
		let t = this.node, n = this.parsedPath, r = n.objectName, i = n.propertyName, a = n.propertyIndex;
		if (t || (t = e.findNode(this.rootNode, n.nodeName), this.node = t), this.getValue = this._getValue_unavailable, this.setValue = this._setValue_unavailable, !t) {
			console.warn("THREE.PropertyBinding: No target node found for track: " + this.path + ".");
			return;
		}
		if (r) {
			let e = n.objectIndex;
			switch (r) {
				case "materials":
					if (!t.material) {
						console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.", this);
						return;
					}
					if (!t.material.materials) {
						console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.", this);
						return;
					}
					t = t.material.materials;
					break;
				case "bones":
					if (!t.skeleton) {
						console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.", this);
						return;
					}
					t = t.skeleton.bones;
					for (let n = 0; n < t.length; n++) if (t[n].name === e) {
						e = n;
						break;
					}
					break;
				case "map":
					if ("map" in t) {
						t = t.map;
						break;
					}
					if (!t.material) {
						console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.", this);
						return;
					}
					if (!t.material.map) {
						console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.", this);
						return;
					}
					t = t.material.map;
					break;
				default:
					if (t[r] === void 0) {
						console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.", this);
						return;
					}
					t = t[r];
			}
			if (e !== void 0) {
				if (t[e] === void 0) {
					console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.", this, t);
					return;
				}
				t = t[e];
			}
		}
		let o = t[i];
		if (o === void 0) {
			let e = n.nodeName;
			console.error("THREE.PropertyBinding: Trying to update property for track: " + e + "." + i + " but it wasn't found.", t);
			return;
		}
		let s = this.Versioning.None;
		this.targetObject = t, t.isMaterial === !0 ? s = this.Versioning.NeedsUpdate : t.isObject3D === !0 && (s = this.Versioning.MatrixWorldNeedsUpdate);
		let c = this.BindingType.Direct;
		if (a !== void 0) {
			if (i === "morphTargetInfluences") {
				if (!t.geometry) {
					console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.", this);
					return;
				}
				if (!t.geometry.morphAttributes) {
					console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.", this);
					return;
				}
				t.morphTargetDictionary[a] !== void 0 && (a = t.morphTargetDictionary[a]);
			}
			c = this.BindingType.ArrayElement, this.resolvedProperty = o, this.propertyIndex = a;
		} else o.fromArray !== void 0 && o.toArray !== void 0 ? (c = this.BindingType.HasFromToArray, this.resolvedProperty = o) : Array.isArray(o) ? (c = this.BindingType.EntireArray, this.resolvedProperty = o) : this.propertyName = i;
		this.getValue = this.GetterByBindingType[c], this.setValue = this.SetterByBindingTypeAndVersioning[c][s];
	}
	unbind() {
		this.node = null, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
	}
};
Y.Composite = yt, Y.prototype.BindingType = {
	Direct: 0,
	EntireArray: 1,
	ArrayElement: 2,
	HasFromToArray: 3
}, Y.prototype.Versioning = {
	None: 0,
	NeedsUpdate: 1,
	MatrixWorldNeedsUpdate: 2
}, Y.prototype.GetterByBindingType = [
	Y.prototype._getValue_direct,
	Y.prototype._getValue_array,
	Y.prototype._getValue_arrayElement,
	Y.prototype._getValue_toArray
], Y.prototype.SetterByBindingTypeAndVersioning = [
	[
		Y.prototype._setValue_direct,
		Y.prototype._setValue_direct_setNeedsUpdate,
		Y.prototype._setValue_direct_setMatrixWorldNeedsUpdate
	],
	[
		Y.prototype._setValue_array,
		Y.prototype._setValue_array_setNeedsUpdate,
		Y.prototype._setValue_array_setMatrixWorldNeedsUpdate
	],
	[
		Y.prototype._setValue_arrayElement,
		Y.prototype._setValue_arrayElement_setNeedsUpdate,
		Y.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate
	],
	[
		Y.prototype._setValue_fromArray,
		Y.prototype._setValue_fromArray_setNeedsUpdate,
		Y.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate
	]
], typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: { revision: "180" } })), typeof window < "u" && (window.__THREE__ ? console.warn("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = "180");
// I:/UE项目/test/vfx-model-curves-test-20261028/tools/model-workshop/node_modules/three/examples/jsm/libs/fflate.module.js
var X = Uint8Array, bt = Uint16Array, xt = Int32Array, St = new X([
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	1,
	1,
	1,
	1,
	2,
	2,
	2,
	2,
	3,
	3,
	3,
	3,
	4,
	4,
	4,
	4,
	5,
	5,
	5,
	5,
	0,
	0,
	0,
	0
]), Ct = new X([
	0,
	0,
	0,
	0,
	1,
	1,
	2,
	2,
	3,
	3,
	4,
	4,
	5,
	5,
	6,
	6,
	7,
	7,
	8,
	8,
	9,
	9,
	10,
	10,
	11,
	11,
	12,
	12,
	13,
	13,
	0,
	0
]), wt = new X([
	16,
	17,
	18,
	0,
	8,
	7,
	9,
	6,
	10,
	5,
	11,
	4,
	12,
	3,
	13,
	2,
	14,
	1,
	15
]), Tt = function(e, t) {
	for (var n = new bt(31), r = 0; r < 31; ++r) n[r] = t += 1 << e[r - 1];
	for (var i = new xt(n[30]), r = 1; r < 30; ++r) for (var a = n[r]; a < n[r + 1]; ++a) i[a] = a - n[r] << 5 | r;
	return {
		b: n,
		r: i
	};
}, Et = Tt(St, 2), Dt = Et.b, Ot = Et.r;
Dt[28] = 258, Ot[258] = 28;
for (var kt = Tt(Ct, 0), At = kt.b, jt = kt.r, Mt = new bt(32768), Z = 0; Z < 32768; ++Z) {
	var Nt = (Z & 43690) >> 1 | (Z & 21845) << 1;
	Nt = (Nt & 52428) >> 2 | (Nt & 13107) << 2, Nt = (Nt & 61680) >> 4 | (Nt & 3855) << 4, Mt[Z] = ((Nt & 65280) >> 8 | (Nt & 255) << 8) >> 1;
}
for (var Pt = (function(e, t, n) {
	for (var r = e.length, i = 0, a = new bt(t); i < r; ++i) e[i] && ++a[e[i] - 1];
	var o = new bt(t);
	for (i = 1; i < t; ++i) o[i] = o[i - 1] + a[i - 1] << 1;
	var s;
	if (n) {
		s = new bt(1 << t);
		var c = 15 - t;
		for (i = 0; i < r; ++i) if (e[i]) for (var l = i << 4 | e[i], u = t - e[i], d = o[e[i] - 1]++ << u, f = d | (1 << u) - 1; d <= f; ++d) s[Mt[d] >> c] = l;
	} else for (s = new bt(r), i = 0; i < r; ++i) e[i] && (s[i] = Mt[o[e[i] - 1]++] >> 15 - e[i]);
	return s;
}), Ft = new X(288), Z = 0; Z < 144; ++Z) Ft[Z] = 8;
for (var Z = 144; Z < 256; ++Z) Ft[Z] = 9;
for (var Z = 256; Z < 280; ++Z) Ft[Z] = 7;
for (var Z = 280; Z < 288; ++Z) Ft[Z] = 8;
for (var It = new X(32), Z = 0; Z < 32; ++Z) It[Z] = 5;
var Lt = /*#__PURE__*/ Pt(Ft, 9, 0), Rt = /*#__PURE__*/ Pt(Ft, 9, 1), zt = /*#__PURE__*/ Pt(It, 5, 0), Bt = /*#__PURE__*/ Pt(It, 5, 1), Vt = function(e) {
	for (var t = e[0], n = 1; n < e.length; ++n) e[n] > t && (t = e[n]);
	return t;
}, Ht = function(e, t, n) {
	var r = t / 8 | 0;
	return (e[r] | e[r + 1] << 8) >> (t & 7) & n;
}, Ut = function(e, t) {
	var n = t / 8 | 0;
	return (e[n] | e[n + 1] << 8 | e[n + 2] << 16) >> (t & 7);
}, Wt = function(e) {
	return (e + 7) / 8 | 0;
}, Gt = function(e, t, n) {
	return (t == null || t < 0) && (t = 0), (n == null || n > e.length) && (n = e.length), new X(e.subarray(t, n));
}, Kt = [
	"unexpected EOF",
	"invalid block type",
	"invalid length/literal",
	"invalid distance",
	"stream finished",
	"no stream handler",
	,
	"no callback",
	"invalid UTF-8 data",
	"extra field too long",
	"date not in range 1980-2099",
	"filename too long",
	"stream finishing",
	"invalid zip data"
], qt = function(e, t, n) {
	var r = Error(t || Kt[e]);
	if (r.code = e, Error.captureStackTrace && Error.captureStackTrace(r, qt), !n) throw r;
	return r;
}, Jt = function(e, t, n, r) {
	var i = e.length, a = r ? r.length : 0;
	if (!i || t.f && !t.l) return n || new X(0);
	var o = !n, s = o || t.i != 2, c = t.i;
	o && (n = new X(i * 3));
	var l = function(e) {
		var t = n.length;
		if (e > t) {
			var r = new X(Math.max(t * 2, e));
			r.set(n), n = r;
		}
	}, u = t.f || 0, d = t.p || 0, f = t.b || 0, p = t.l, m = t.d, h = t.m, g = t.n, _ = i * 8;
	do {
		if (!p) {
			u = Ht(e, d, 1);
			var v = Ht(e, d + 1, 3);
			if (d += 3, !v) {
				var y = Wt(d) + 4, b = e[y - 4] | e[y - 3] << 8, x = y + b;
				if (x > i) {
					c && qt(0);
					break;
				}
				s && l(f + b), n.set(e.subarray(y, x), f), t.b = f += b, t.p = d = x * 8, t.f = u;
				continue;
			}
			if (v == 1) p = Rt, m = Bt, h = 9, g = 5;
			else if (v == 2) {
				var S = Ht(e, d, 31) + 257, C = Ht(e, d + 10, 15) + 4, w = S + Ht(e, d + 5, 31) + 1;
				d += 14;
				for (var T = new X(w), E = new X(19), D = 0; D < C; ++D) E[wt[D]] = Ht(e, d + D * 3, 7);
				d += C * 3;
				for (var O = Vt(E), k = (1 << O) - 1, A = Pt(E, O, 1), D = 0; D < w;) {
					var j = A[Ht(e, d, k)];
					d += j & 15;
					var y = j >> 4;
					if (y < 16) T[D++] = y;
					else {
						var M = 0, N = 0;
						for (y == 16 ? (N = 3 + Ht(e, d, 3), d += 2, M = T[D - 1]) : y == 17 ? (N = 3 + Ht(e, d, 7), d += 3) : y == 18 && (N = 11 + Ht(e, d, 127), d += 7); N--;) T[D++] = M;
					}
				}
				var P = T.subarray(0, S), F = T.subarray(S);
				h = Vt(P), g = Vt(F), p = Pt(P, h, 1), m = Pt(F, g, 1);
			} else qt(1);
			if (d > _) {
				c && qt(0);
				break;
			}
		}
		s && l(f + 131072);
		for (var ee = (1 << h) - 1, I = (1 << g) - 1, te = d;; te = d) {
			var M = p[Ut(e, d) & ee], L = M >> 4;
			if (d += M & 15, d > _) {
				c && qt(0);
				break;
			}
			if (M || qt(2), L < 256) n[f++] = L;
			else if (L == 256) {
				te = d, p = null;
				break;
			} else {
				var R = L - 254;
				if (L > 264) {
					var D = L - 257, z = St[D];
					R = Ht(e, d, (1 << z) - 1) + Dt[D], d += z;
				}
				var B = m[Ut(e, d) & I], V = B >> 4;
				B || qt(3), d += B & 15;
				var F = At[V];
				if (V > 3) {
					var z = Ct[V];
					F += Ut(e, d) & (1 << z) - 1, d += z;
				}
				if (d > _) {
					c && qt(0);
					break;
				}
				s && l(f + 131072);
				var ne = f + R;
				if (f < F) {
					var re = a - F, ie = Math.min(F, ne);
					for (re + f < 0 && qt(3); f < ie; ++f) n[f] = r[re + f];
				}
				for (; f < ne; ++f) n[f] = n[f - F];
			}
		}
		t.l = p, t.p = te, t.b = f, t.f = u, p && (u = 1, t.m = h, t.d = m, t.n = g);
	} while (!u);
	return f != n.length && o ? Gt(n, 0, f) : n.subarray(0, f);
}, Yt = function(e, t, n) {
	n <<= t & 7;
	var r = t / 8 | 0;
	e[r] |= n, e[r + 1] |= n >> 8;
}, Xt = function(e, t, n) {
	n <<= t & 7;
	var r = t / 8 | 0;
	e[r] |= n, e[r + 1] |= n >> 8, e[r + 2] |= n >> 16;
}, Zt = function(e, t) {
	for (var n = [], r = 0; r < e.length; ++r) e[r] && n.push({
		s: r,
		f: e[r]
	});
	var i = n.length, a = n.slice();
	if (!i) return {
		t: an,
		l: 0
	};
	if (i == 1) {
		var o = new X(n[0].s + 1);
		return o[n[0].s] = 1, {
			t: o,
			l: 1
		};
	}
	n.sort(function(e, t) {
		return e.f - t.f;
	}), n.push({
		s: -1,
		f: 25001
	});
	var s = n[0], c = n[1], l = 0, u = 1, d = 2;
	for (n[0] = {
		s: -1,
		f: s.f + c.f,
		l: s,
		r: c
	}; u != i - 1;) s = n[n[l].f < n[d].f ? l++ : d++], c = n[l != u && n[l].f < n[d].f ? l++ : d++], n[u++] = {
		s: -1,
		f: s.f + c.f,
		l: s,
		r: c
	};
	for (var f = a[0].s, r = 1; r < i; ++r) a[r].s > f && (f = a[r].s);
	var p = new bt(f + 1), m = Qt(n[u - 1], p, 0);
	if (m > t) {
		var r = 0, h = 0, g = m - t, _ = 1 << g;
		for (a.sort(function(e, t) {
			return p[t.s] - p[e.s] || e.f - t.f;
		}); r < i; ++r) {
			var v = a[r].s;
			if (p[v] > t) h += _ - (1 << m - p[v]), p[v] = t;
			else break;
		}
		for (h >>= g; h > 0;) {
			var y = a[r].s;
			p[y] < t ? h -= 1 << t - p[y]++ - 1 : ++r;
		}
		for (; r >= 0 && h; --r) {
			var b = a[r].s;
			p[b] == t && (--p[b], ++h);
		}
		m = t;
	}
	return {
		t: new X(p),
		l: m
	};
}, Qt = function(e, t, n) {
	return e.s == -1 ? Math.max(Qt(e.l, t, n + 1), Qt(e.r, t, n + 1)) : t[e.s] = n;
}, $t = function(e) {
	for (var t = e.length; t && !e[--t];);
	for (var n = new bt(++t), r = 0, i = e[0], a = 1, o = function(e) {
		n[r++] = e;
	}, s = 1; s <= t; ++s) if (e[s] == i && s != t) ++a;
	else {
		if (!i && a > 2) {
			for (; a > 138; a -= 138) o(32754);
			a > 2 && (o(a > 10 ? a - 11 << 5 | 28690 : a - 3 << 5 | 12305), a = 0);
		} else if (a > 3) {
			for (o(i), --a; a > 6; a -= 6) o(8304);
			a > 2 && (o(a - 3 << 5 | 8208), a = 0);
		}
		for (; a--;) o(i);
		a = 1, i = e[s];
	}
	return {
		c: n.subarray(0, r),
		n: t
	};
}, en = function(e, t) {
	for (var n = 0, r = 0; r < t.length; ++r) n += e[r] * t[r];
	return n;
}, tn = function(e, t, n) {
	var r = n.length, i = Wt(t + 2);
	e[i] = r & 255, e[i + 1] = r >> 8, e[i + 2] = e[i] ^ 255, e[i + 3] = e[i + 1] ^ 255;
	for (var a = 0; a < r; ++a) e[i + a + 4] = n[a];
	return (i + 4 + r) * 8;
}, nn = function(e, t, n, r, i, a, o, s, c, l, u) {
	Yt(t, u++, n), ++i[256];
	for (var d = Zt(i, 15), f = d.t, p = d.l, m = Zt(a, 15), h = m.t, g = m.l, _ = $t(f), v = _.c, y = _.n, b = $t(h), x = b.c, S = b.n, C = new bt(19), w = 0; w < v.length; ++w) ++C[v[w] & 31];
	for (var w = 0; w < x.length; ++w) ++C[x[w] & 31];
	for (var T = Zt(C, 7), E = T.t, D = T.l, O = 19; O > 4 && !E[wt[O - 1]]; --O);
	var k = l + 5 << 3, A = en(i, Ft) + en(a, It) + o, j = en(i, f) + en(a, h) + o + 14 + 3 * O + en(C, E) + 2 * C[16] + 3 * C[17] + 7 * C[18];
	if (c >= 0 && k <= A && k <= j) return tn(t, u, e.subarray(c, c + l));
	var M, N, P, F;
	if (Yt(t, u, 1 + (j < A)), u += 2, j < A) {
		M = Pt(f, p, 0), N = f, P = Pt(h, g, 0), F = h;
		var ee = Pt(E, D, 0);
		Yt(t, u, y - 257), Yt(t, u + 5, S - 1), Yt(t, u + 10, O - 4), u += 14;
		for (var w = 0; w < O; ++w) Yt(t, u + 3 * w, E[wt[w]]);
		u += 3 * O;
		for (var I = [v, x], te = 0; te < 2; ++te) for (var L = I[te], w = 0; w < L.length; ++w) {
			var R = L[w] & 31;
			Yt(t, u, ee[R]), u += E[R], R > 15 && (Yt(t, u, L[w] >> 5 & 127), u += L[w] >> 12);
		}
	} else M = Lt, N = Ft, P = zt, F = It;
	for (var w = 0; w < s; ++w) {
		var z = r[w];
		if (z > 255) {
			var R = z >> 18 & 31;
			Xt(t, u, M[R + 257]), u += N[R + 257], R > 7 && (Yt(t, u, z >> 23 & 31), u += St[R]);
			var B = z & 31;
			Xt(t, u, P[B]), u += F[B], B > 3 && (Xt(t, u, z >> 5 & 8191), u += Ct[B]);
		} else Xt(t, u, M[z]), u += N[z];
	}
	return Xt(t, u, M[256]), u + N[256];
}, rn = /*#__PURE__*/ new xt([
	65540,
	131080,
	131088,
	131104,
	262176,
	1048704,
	1048832,
	2114560,
	2117632
]), an = /*#__PURE__*/ new X(0), on = function(e, t, n, r, i, a) {
	var o = a.z || e.length, s = new X(r + o + 5 * (1 + Math.ceil(o / 7e3)) + i), c = s.subarray(r, s.length - i), l = a.l, u = (a.r || 0) & 7;
	if (t) {
		u && (c[0] = a.r >> 3);
		for (var d = rn[t - 1], f = d >> 13, p = d & 8191, m = (1 << n) - 1, h = a.p || new bt(32768), g = a.h || new bt(m + 1), _ = Math.ceil(n / 3), v = 2 * _, y = function(t) {
			return (e[t] ^ e[t + 1] << _ ^ e[t + 2] << v) & m;
		}, b = new xt(25e3), x = new bt(288), S = new bt(32), C = 0, w = 0, T = a.i || 0, E = 0, D = a.w || 0, O = 0; T + 2 < o; ++T) {
			var k = y(T), A = T & 32767, j = g[k];
			if (h[A] = j, g[k] = A, D <= T) {
				var M = o - T;
				if ((C > 7e3 || E > 24576) && (M > 423 || !l)) {
					u = nn(e, c, 0, b, x, S, w, E, O, T - O, u), E = C = w = 0, O = T;
					for (var N = 0; N < 286; ++N) x[N] = 0;
					for (var N = 0; N < 30; ++N) S[N] = 0;
				}
				var P = 2, F = 0, ee = p, I = A - j & 32767;
				if (M > 2 && k == y(T - I)) for (var te = Math.min(f, M) - 1, L = Math.min(32767, T), R = Math.min(258, M); I <= L && --ee && A != j;) {
					if (e[T + P] == e[T + P - I]) {
						for (var z = 0; z < R && e[T + z] == e[T + z - I]; ++z);
						if (z > P) {
							if (P = z, F = I, z > te) break;
							for (var B = Math.min(I, z - 2), V = 0, N = 0; N < B; ++N) {
								var ne = T - I + N & 32767, re = ne - h[ne] & 32767;
								re > V && (V = re, j = ne);
							}
						}
					}
					A = j, j = h[A], I += A - j & 32767;
				}
				if (F) {
					b[E++] = 268435456 | Ot[P] << 18 | jt[F];
					var ie = Ot[P] & 31, ae = jt[F] & 31;
					w += St[ie] + Ct[ae], ++x[257 + ie], ++S[ae], D = T + P, ++C;
				} else b[E++] = e[T], ++x[e[T]];
			}
		}
		for (T = Math.max(T, D); T < o; ++T) b[E++] = e[T], ++x[e[T]];
		u = nn(e, c, l, b, x, S, w, E, O, T - O, u), l || (a.r = u & 7 | c[u / 8 | 0] << 3, u -= 7, a.h = g, a.p = h, a.i = T, a.w = D);
	} else {
		for (var T = a.w || 0; T < o + l; T += 65535) {
			var oe = T + 65535;
			oe >= o && (c[u / 8 | 0] = l, oe = o), u = tn(c, u + 1, e.subarray(T, oe));
		}
		a.i = o;
	}
	return Gt(s, 0, r + Wt(u) + i);
}, sn = function() {
	var e = 1, t = 0;
	return {
		p: function(n) {
			for (var r = e, i = t, a = n.length | 0, o = 0; o != a;) {
				for (var s = Math.min(o + 2655, a); o < s; ++o) i += r += n[o];
				r = (r & 65535) + 15 * (r >> 16), i = (i & 65535) + 15 * (i >> 16);
			}
			e = r, t = i;
		},
		d: function() {
			return e %= 65521, t %= 65521, (e & 255) << 24 | (e & 65280) << 8 | (t & 255) << 8 | t >> 8;
		}
	};
}, cn = function(e, t, n, r, i) {
	if (!i && (i = { l: 1 }, t.dictionary)) {
		var a = t.dictionary.subarray(-32768), o = new X(a.length + e.length);
		o.set(a), o.set(e, a.length), e = o, i.w = a.length;
	}
	return on(e, t.level == null ? 6 : t.level, t.mem == null ? i.l ? Math.ceil(Math.max(8, Math.min(13, Math.log(e.length))) * 1.5) : 20 : 12 + t.mem, n, r, i);
}, ln = function(e, t, n) {
	for (; n; ++t) e[t] = n, n >>>= 8;
}, un = function(e, t) {
	var n = t.level, r = n == 0 ? 0 : n < 6 ? 1 : n == 9 ? 3 : 2;
	if (e[0] = 120, e[1] = r << 6 | (t.dictionary && 32), e[1] |= 31 - (e[0] << 8 | e[1]) % 31, t.dictionary) {
		var i = sn();
		i.p(t.dictionary), ln(e, 2, i.d());
	}
}, dn = function(e, t) {
	return ((e[0] & 15) != 8 || e[0] >> 4 > 7 || (e[0] << 8 | e[1]) % 31) && qt(6, "invalid zlib data"), (e[1] >> 5 & 1) == +!t && qt(6, "invalid zlib data: " + (e[1] & 32 ? "need" : "unexpected") + " dictionary"), (e[1] >> 3 & 4) + 2;
};
function fn(e, t) {
	t ||= {};
	var n = sn();
	n.p(e);
	var r = cn(e, t, t.dictionary ? 6 : 2, 4);
	return un(r, t), ln(r, r.length - 4, n.d()), r;
}
function pn(e, t) {
	return Jt(e.subarray(dn(e, t && t.dictionary), -4), { i: 2 }, t && t.out, t && t.dictionary);
}
var mn = typeof TextDecoder < "u" && /*#__PURE__*/ new TextDecoder();
try {
	mn.decode(an, { stream: !0 });
} catch {}
// I:/UE项目/test/vfx-model-curves-test-20261028/tools/model-workshop/node_modules/three/examples/jsm/exporters/EXRExporter.js
var hn = new TextEncoder(), gn = class {
	async parse(e, t, n) {
		if (!e || !(e.isWebGLRenderer || e.isWebGPURenderer || e.isDataTexture)) throw Error("EXRExporter.parse: Unsupported first parameter, expected instance of WebGLRenderer, WebGPURenderer or DataTexture.");
		if (e.isWebGLRenderer || e.isWebGPURenderer) {
			let r = e, i = t, a = n;
			_n(i);
			let o = yn(i, a);
			return Dn(Cn(Sn(await xn(r, i, o), o), o), o);
		}
		if (e.isDataTexture) {
			let n = e, r = t;
			vn(n);
			let i = bn(n, r), a = n.image.data;
			return Dn(Cn(Sn(a, i), i), i);
		}
	}
};
function _n(e) {
	if (!e || !e.isRenderTarget) throw Error("EXRExporter.parse: Unsupported second parameter, expected instance of WebGLRenderTarget.");
	if (e.isWebGLCubeRenderTarget || e.isWebGL3DRenderTarget || e.isWebGLArrayRenderTarget) throw Error("EXRExporter.parse: Unsupported render target type, expected instance of WebGLRenderTarget.");
	if (e.texture.type !== 1015 && e.texture.type !== 1016) throw Error("EXRExporter.parse: Unsupported WebGLRenderTarget texture type.");
	if (e.texture.format !== 1023) throw Error("EXRExporter.parse: Unsupported WebGLRenderTarget texture format, expected RGBAFormat.");
}
function vn(e) {
	if (e.type !== 1015 && e.type !== 1016) throw Error("EXRExporter.parse: Unsupported DataTexture texture type.");
	if (e.format !== 1023) throw Error("EXRExporter.parse: Unsupported DataTexture texture format, expected RGBAFormat.");
	if (!e.image.data) throw Error("EXRExporter.parse: Invalid DataTexture image data.");
	if (e.type === 1015 && e.image.data.constructor.name !== "Float32Array") throw Error("EXRExporter.parse: DataTexture image data doesn't match type, expected 'Float32Array'.");
	if (e.type === 1016 && e.image.data.constructor.name !== "Uint16Array") throw Error("EXRExporter.parse: DataTexture image data doesn't match type, expected 'Uint16Array'.");
}
function yn(e, t = {}) {
	let n = {
		0: 1,
		2: 1,
		3: 16
	}, r = e.width, i = e.height, a = e.texture.type, o = e.texture.format, s = t.compression === void 0 ? 3 : t.compression, c = (t.type === void 0 ? 1016 : t.type) === 1015 ? 2 : 1, l = n[s];
	return {
		width: r,
		height: i,
		type: a,
		format: o,
		compression: s,
		blockLines: l,
		dataType: c,
		dataSize: 2 * c,
		numBlocks: Math.ceil(i / l),
		numInputChannels: 4,
		numOutputChannels: 4
	};
}
function bn(e, t = {}) {
	let n = {
		0: 1,
		2: 1,
		3: 16
	}, r = e.image.width, i = e.image.height, a = e.type, o = e.format, s = t.compression === void 0 ? 3 : t.compression, c = (t.type === void 0 ? 1016 : t.type) === 1015 ? 2 : 1, l = n[s];
	return {
		width: r,
		height: i,
		type: a,
		format: o,
		compression: s,
		blockLines: l,
		dataType: c,
		dataSize: 2 * c,
		numBlocks: Math.ceil(i / l),
		numInputChannels: 4,
		numOutputChannels: 4
	};
}
async function xn(e, t, n) {
	let r;
	return e.isWebGLRenderer ? (r = n.type === 1015 ? new Float32Array(n.width * n.height * n.numInputChannels) : new Uint16Array(n.width * n.height * n.numInputChannels), await e.readRenderTargetPixelsAsync(t, 0, 0, n.width, n.height, r)) : r = await e.readRenderTargetPixelsAsync(t, 0, 0, n.width, n.height), r;
}
function Sn(e, t) {
	let n = t.width, r = t.height, i = {
		r: 0,
		g: 0,
		b: 0,
		a: 0
	}, a = { value: 0 }, o = +(t.numOutputChannels == 4), s = t.type == 1015 ? Fn : Pn, c = t.dataType == 1 ? An : jn, l = new Uint8Array(t.width * t.height * t.numOutputChannels * t.dataSize), u = new DataView(l.buffer);
	for (let l = 0; l < r; ++l) for (let d = 0; d < n; ++d) {
		let f = l * n * 4 + d * 4, p = s(e, f), m = s(e, f + 1), h = s(e, f + 2), g = s(e, f + 3), _ = (r - l - 1) * n * (3 + o) * t.dataSize;
		On(i, p, m, h, g), a.value = _ + d * t.dataSize, c(u, i.a, a), a.value = _ + o * n * t.dataSize + d * t.dataSize, c(u, i.b, a), a.value = _ + (1 + o) * n * t.dataSize + d * t.dataSize, c(u, i.g, a), a.value = _ + (2 + o) * n * t.dataSize + d * t.dataSize, c(u, i.r, a);
	}
	return l;
}
function Cn(e, t) {
	let n, r, i = 0, a = {
		data: [],
		totalSize: 0
	}, o = t.width * t.numOutputChannels * t.blockLines * t.dataSize;
	switch (t.compression) {
		case 0:
			n = wn;
			break;
		case 2:
		case 3: n = Tn;
	}
	t.compression !== 0 && (r = new Uint8Array(o));
	for (let s = 0; s < t.numBlocks; ++s) {
		let t = e.subarray(o * s, o * (s + 1)), c = n(t, r);
		i += c.length, a.data.push({
			dataChunk: c,
			size: c.length
		});
	}
	return a.totalSize = i, a;
}
function wn(e) {
	return e;
}
function Tn(e, t) {
	let n = 0, r = Math.floor((e.length + 1) / 2), i = 0, a = e.length - 1;
	for (; !(i > a || (t[n++] = e[i++], i > a));) t[r++] = e[i++];
	let o = t[0];
	for (let e = 1; e < t.length; e++) {
		let n = t[e] - o + 384;
		o = t[e], t[e] = n;
	}
	return fn(t);
}
function En(e, t, n) {
	let r = { value: 0 }, i = new DataView(e.buffer);
	Q(i, 20000630, r), Q(i, 2, r), $(i, "compression", r), $(i, "compression", r), Q(i, 1, r), kn(i, n.compression, r), $(i, "screenWindowCenter", r), $(i, "v2f", r), Q(i, 8, r), Q(i, 0, r), Q(i, 0, r), $(i, "screenWindowWidth", r), $(i, "float", r), Q(i, 4, r), jn(i, 1, r), $(i, "pixelAspectRatio", r), $(i, "float", r), Q(i, 4, r), jn(i, 1, r), $(i, "lineOrder", r), $(i, "lineOrder", r), Q(i, 1, r), kn(i, 0, r), $(i, "dataWindow", r), $(i, "box2i", r), Q(i, 16, r), Q(i, 0, r), Q(i, 0, r), Q(i, n.width - 1, r), Q(i, n.height - 1, r), $(i, "displayWindow", r), $(i, "box2i", r), Q(i, 16, r), Q(i, 0, r), Q(i, 0, r), Q(i, n.width - 1, r), Q(i, n.height - 1, r), $(i, "channels", r), $(i, "chlist", r), Q(i, n.numOutputChannels * 18 + 1, r), $(i, "A", r), Q(i, n.dataType, r), r.value += 4, Q(i, 1, r), Q(i, 1, r), $(i, "B", r), Q(i, n.dataType, r), r.value += 4, Q(i, 1, r), Q(i, 1, r), $(i, "G", r), Q(i, n.dataType, r), r.value += 4, Q(i, 1, r), Q(i, 1, r), $(i, "R", r), Q(i, n.dataType, r), r.value += 4, Q(i, 1, r), Q(i, 1, r), kn(i, 0, r), kn(i, 0, r);
	let a = r.value + n.numBlocks * 8;
	for (let e = 0; e < t.data.length; ++e) Mn(i, a, r), a += t.data[e].size + 8;
}
function Dn(e, t) {
	let n = t.numBlocks * 8, r = 259 + 18 * t.numOutputChannels, i = { value: r + n }, a = new Uint8Array(r + n + e.totalSize + t.numBlocks * 8), o = new DataView(a.buffer);
	En(a, e, t);
	for (let n = 0; n < e.data.length; ++n) {
		let r = e.data[n].dataChunk, s = e.data[n].size;
		Q(o, n * t.blockLines, i), Q(o, s, i), a.set(r, i.value), i.value += s;
	}
	return a;
}
function On(e, t, n, r, i) {
	e.r = t, e.g = n, e.b = r, e.a = i;
}
function kn(e, t, n) {
	e.setUint8(n.value, t), n.value += 1;
}
function Q(e, t, n) {
	e.setUint32(n.value, t, !0), n.value += 4;
}
function An(e, t, n) {
	e.setUint16(n.value, Be.toHalfFloat(t), !0), n.value += 2;
}
function jn(e, t, n) {
	e.setFloat32(n.value, t, !0), n.value += 4;
}
function Mn(e, t, n) {
	e.setBigUint64(n.value, BigInt(t), !0), n.value += 8;
}
function $(e, t, n) {
	let r = hn.encode(t + "\0");
	for (let t = 0; t < r.length; ++t) kn(e, r[t], n);
}
function Nn(e) {
	let t = (e & 31744) >> 10, n = e & 1023;
	return (e >> 15 ? -1 : 1) * (t ? t === 31 ? n ? NaN : Infinity : 2 ** (t - 15) * (1 + n / 1024) : n / 1024 * 6103515625e-14);
}
function Pn(e, t) {
	return Nn(e[t]);
}
function Fn(e, t) {
	return e[t];
}
// I:/UE项目/test/vfx-model-curves-test-20261028/tools/model-workshop/node_modules/three/examples/jsm/loaders/EXRLoader.js
var In = class extends ct {
	constructor(e) {
		super(e), this.type = s, this.outputFormat = c;
	}
	parse(e) {
		let t = 65536, n = 8192, r = 65537, i = 16384, a = 16383, d = 65535, f = 2.7182818 ** 2.2;
		function p(e, n) {
			let r = 0;
			for (let i = 0; i < t; ++i) (i == 0 || e[i >> 3] & 1 << (i & 7)) && (n[r++] = i);
			let i = r - 1;
			for (; r < t;) n[r++] = 0;
			return i;
		}
		function m(e) {
			for (let t = 0; t < i; t++) e[t] = {}, e[t].len = 0, e[t].lit = 0, e[t].p = null;
		}
		let h = {
			l: 0,
			c: 0,
			lc: 0
		};
		function g(e, t, n, r, i) {
			for (; n < e;) t = t << 8 | ge(r, i), n += 8;
			n -= e, h.l = t >> n & (1 << e) - 1, h.c = t, h.lc = n;
		}
		let _ = Array(59);
		function y(e) {
			for (let e = 0; e <= 58; ++e) _[e] = 0;
			for (let t = 0; t < r; ++t) _[e[t]] += 1;
			let t = 0;
			for (let e = 58; e > 0; --e) {
				let n = t + _[e] >> 1;
				_[e] = t, t = n;
			}
			for (let t = 0; t < r; ++t) {
				let n = e[t];
				n > 0 && (e[t] = n | _[n]++ << 6);
			}
		}
		function b(e, t, n, r, i, a) {
			let o = t, s = 0, c = 0;
			for (; r <= i; r++) {
				if (o.value - t.value > n) return !1;
				g(6, s, c, e, o);
				let l = h.l;
				if (s = h.c, c = h.lc, a[r] = l, l == 63) {
					if (o.value - t.value > n) throw Error("Something wrong with hufUnpackEncTable");
					g(8, s, c, e, o);
					let l = h.l + 6;
					if (s = h.c, c = h.lc, r + l > i + 1) throw Error("Something wrong with hufUnpackEncTable");
					for (; l--;) a[r++] = 0;
					r--;
				} else if (l >= 59) {
					let e = l - 59 + 2;
					if (r + e > i + 1) throw Error("Something wrong with hufUnpackEncTable");
					for (; e--;) a[r++] = 0;
					r--;
				}
			}
			y(a);
		}
		function x(e) {
			return e & 63;
		}
		function S(e) {
			return e >> 6;
		}
		function C(e, t, n, r) {
			for (; t <= n; t++) {
				let n = S(e[t]), i = x(e[t]);
				if (n >> i) throw Error("Invalid table entry");
				if (i > 14) {
					let e = r[n >> i - 14];
					if (e.len) throw Error("Invalid table entry");
					if (e.lit++, e.p) {
						let t = e.p;
						e.p = Array(e.lit);
						for (let n = 0; n < e.lit - 1; ++n) e.p[n] = t[n];
					} else e.p = [,];
					e.p[e.lit - 1] = t;
				} else if (i) {
					let e = 0;
					for (let a = 1 << 14 - i; a > 0; a--) {
						let a = r[(n << 14 - i) + e];
						if (a.len || a.p) throw Error("Invalid table entry");
						a.len = i, a.lit = t, e++;
					}
				}
			}
			return !0;
		}
		let w = {
			c: 0,
			lc: 0
		};
		function T(e, t, n, r) {
			e = e << 8 | ge(n, r), t += 8, w.c = e, w.lc = t;
		}
		let E = {
			c: 0,
			lc: 0
		};
		function D(e, t, n, r, i, a, o, s, c) {
			if (e == t) {
				r < 8 && (T(n, r, i, a), n = w.c, r = w.lc), r -= 8;
				let e = n >> r;
				if (e = new Uint8Array([e])[0], s.value + e > c) return !1;
				let t = o[s.value - 1];
				for (; e-- > 0;) o[s.value++] = t;
			} else if (s.value < c) o[s.value++] = e;
			else return !1;
			E.c = n, E.lc = r;
		}
		function O(e) {
			return e & 65535;
		}
		function k(e) {
			let t = O(e);
			return t > 32767 ? t - 65536 : t;
		}
		let A = {
			a: 0,
			b: 0
		};
		function j(e, t) {
			let n = k(e), r = k(t), i = n + (r & 1) + (r >> 1), a = i, o = i - r;
			A.a = a, A.b = o;
		}
		function M(e, t) {
			let n = O(e), r = O(t), i = n - (r >> 1) & d, a = r + i - 32768 & d;
			A.a = a, A.b = i;
		}
		function N(e, t, n, r, i, a, o) {
			let s = o < 16384, c = n > i ? i : n, l = 1, u, d;
			for (; l <= c;) l <<= 1;
			for (l >>= 1, u = l, l >>= 1; l >= 1;) {
				d = 0;
				let o = d + a * (i - u), c = a * l, f = a * u, p = r * l, m = r * u, h, g, _, v;
				for (; d <= o; d += f) {
					let i = d, a = d + r * (n - u);
					for (; i <= a; i += m) {
						let n = i + p, r = i + c, a = r + p;
						s ? (j(e[i + t], e[r + t]), h = A.a, _ = A.b, j(e[n + t], e[a + t]), g = A.a, v = A.b, j(h, g), e[i + t] = A.a, e[n + t] = A.b, j(_, v), e[r + t] = A.a, e[a + t] = A.b) : (M(e[i + t], e[r + t]), h = A.a, _ = A.b, M(e[n + t], e[a + t]), g = A.a, v = A.b, M(h, g), e[i + t] = A.a, e[n + t] = A.b, M(_, v), e[r + t] = A.a, e[a + t] = A.b);
					}
					if (n & l) {
						let n = i + c;
						s ? j(e[i + t], e[n + t]) : M(e[i + t], e[n + t]), h = A.a, e[n + t] = A.b, e[i + t] = h;
					}
				}
				if (i & l) {
					let i = d, a = d + r * (n - u);
					for (; i <= a; i += m) {
						let n = i + p;
						s ? j(e[i + t], e[n + t]) : M(e[i + t], e[n + t]), h = A.a, e[n + t] = A.b, e[i + t] = h;
					}
				}
				u = l, l >>= 1;
			}
			return d;
		}
		function P(e, t, n, r, i, o, s, c, l) {
			let u = 0, d = 0, f = s, p = Math.trunc(r.value + (i + 7) / 8);
			for (; r.value < p;) for (T(u, d, n, r), u = w.c, d = w.lc; d >= 14;) {
				let i = t[u >> d - 14 & a];
				if (i.len) d -= i.len, D(i.lit, o, u, d, n, r, c, l, f), u = E.c, d = E.lc;
				else {
					if (!i.p) throw Error("hufDecode issues");
					let t = 0;
					for (; t < i.lit; t++) {
						let a = x(e[i.p[t]]);
						for (; d < a && r.value < p;) T(u, d, n, r), u = w.c, d = w.lc;
						if (d >= a && S(e[i.p[t]]) == (u >> d - a & (1 << a) - 1)) {
							d -= a, D(i.p[t], o, u, d, n, r, c, l, f), u = E.c, d = E.lc;
							break;
						}
					}
					if (t == i.lit) throw Error("hufDecode issues");
				}
			}
			let m = 8 - i & 7;
			for (u >>= m, d -= m; d > 0;) {
				let e = t[u << 14 - d & a];
				if (e.len) d -= e.len, D(e.lit, o, u, d, n, r, c, l, f), u = E.c, d = E.lc;
				else throw Error("hufDecode issues");
			}
			return !0;
		}
		function F(e, t, n, a, o, s) {
			let c = { value: 0 }, l = n.value, u = U(t, n), d = U(t, n);
			n.value += 4;
			let f = U(t, n);
			if (n.value += 4, u < 0 || u >= r || d < 0 || d >= r) throw Error("Something wrong with HUF_ENCSIZE");
			let p = Array(r), h = Array(i);
			if (m(h), b(e, n, a - (n.value - l), u, d, p), f > 8 * (a - (n.value - l))) throw Error("Something wrong with hufUncompress");
			C(p, u, d, h), P(p, h, e, n, f, d, s, o, c);
		}
		function ee(e, t, n) {
			for (let r = 0; r < n; ++r) t[r] = e[t[r]];
		}
		function I(e) {
			for (let t = 1; t < e.length; t++) {
				let n = e[t - 1] + e[t] - 128;
				e[t] = n;
			}
		}
		function te(e, t) {
			let n = 0, r = Math.floor((e.length + 1) / 2), i = 0, a = e.length - 1;
			for (; !(i > a || (t[i++] = e[n++], i > a));) t[i++] = e[r++];
		}
		function L(e) {
			let t = e.byteLength, n = [], r = 0, i = new DataView(e);
			for (; t > 0;) {
				let e = i.getInt8(r++);
				if (e < 0) {
					let a = -e;
					t -= a + 1;
					for (let e = 0; e < a; e++) n.push(i.getUint8(r++));
				} else {
					let a = e;
					t -= 2;
					let o = i.getUint8(r++);
					for (let e = 0; e < a + 1; e++) n.push(o);
				}
			}
			return n;
		}
		function R(e, t, n, r, i, a) {
			let o = new DataView(a.buffer), s = n[e.idx[0]].width, c = n[e.idx[0]].height, l = Math.floor(s / 8), u = Math.ceil(s / 8), d = Math.ceil(c / 8), f = s - (u - 1) * 8, p = c - (d - 1) * 8, m = { value: 0 }, h = [
				,
				,
				,
			], g = [
				,
				,
				,
			], _ = [
				,
				,
				,
			], v = [
				,
				,
				,
			], y = [
				,
				,
				,
			];
			for (let n = 0; n < 3; ++n) y[n] = t[e.idx[n]], h[n] = n < 1 ? 0 : h[n - 1] + u * d, g[n] = /* @__PURE__ */ new Float32Array(64), _[n] = /* @__PURE__ */ new Uint16Array(64), v[n] = new Uint16Array(u * 64);
			for (let t = 0; t < d; ++t) {
				let a = 8;
				t == d - 1 && (a = p);
				let s = 8;
				for (let e = 0; e < u; ++e) {
					e == u - 1 && (s = f);
					for (let e = 0; e < 3; ++e) _[e].fill(0), _[e][0] = i[h[e]++], B(m, r, _[e]), V(_[e], g[e]), ne(g[e]);
					re(g);
					for (let t = 0; t < 3; ++t) ie(g[t], v[t], e * 64);
				}
				let c = 0;
				for (let r = 0; r < 3; ++r) {
					let i = n[e.idx[r]].type;
					for (let e = 8 * t; e < 8 * t + a; ++e) {
						c = y[r][e];
						for (let t = 0; t < l; ++t) {
							let n = t * 64 + (e & 7) * 8;
							o.setUint16(c + 0 * i, v[r][n + 0], !0), o.setUint16(c + 2 * i, v[r][n + 1], !0), o.setUint16(c + 4 * i, v[r][n + 2], !0), o.setUint16(c + 6 * i, v[r][n + 3], !0), o.setUint16(c + 8 * i, v[r][n + 4], !0), o.setUint16(c + 10 * i, v[r][n + 5], !0), o.setUint16(c + 12 * i, v[r][n + 6], !0), o.setUint16(c + 14 * i, v[r][n + 7], !0), c += 16 * i;
						}
					}
					if (l != u) for (let e = 8 * t; e < 8 * t + a; ++e) {
						let t = y[r][e] + 8 * l * 2 * i, n = l * 64 + (e & 7) * 8;
						for (let e = 0; e < s; ++e) o.setUint16(t + e * 2 * i, v[r][n + e], !0);
					}
				}
			}
			let b = new Uint16Array(s);
			o = new DataView(a.buffer);
			for (let t = 0; t < 3; ++t) {
				n[e.idx[t]].decoded = !0;
				let r = n[e.idx[t]].type;
				if (n[t].type == 2) for (let e = 0; e < c; ++e) {
					let n = y[t][e];
					for (let e = 0; e < s; ++e) b[e] = o.getUint16(n + e * 2 * r, !0);
					for (let e = 0; e < s; ++e) o.setFloat32(n + e * 2 * r, K(b[e]), !0);
				}
			}
		}
		function z(e, t, n, r, i, a) {
			let o = new DataView(a.buffer), s = n[e], c = s.width, l = s.height, u = Math.ceil(c / 8), d = Math.ceil(l / 8), f = Math.floor(c / 8), p = c - (u - 1) * 8, m = l - (d - 1) * 8, h = { value: 0 }, g = 0, _ = /* @__PURE__ */ new Float32Array(64), v = /* @__PURE__ */ new Uint16Array(64), y = new Uint16Array(u * 64);
			for (let n = 0; n < d; ++n) {
				let a = 8;
				n == d - 1 && (a = m);
				for (let e = 0; e < u; ++e) v.fill(0), v[0] = i[g++], B(h, r, v), V(v, _), ne(_), ie(_, y, e * 64);
				for (let r = 8 * n; r < 8 * n + a; ++r) {
					let n = t[e][r];
					for (let e = 0; e < f; ++e) {
						let t = e * 64 + (r & 7) * 8;
						for (let e = 0; e < 8; ++e) o.setUint16(n + e * 2 * s.type, y[t + e], !0);
						n += 16 * s.type;
					}
					if (u != f) {
						let e = f * 64 + (r & 7) * 8;
						for (let t = 0; t < p; ++t) o.setUint16(n + t * 2 * s.type, y[e + t], !0);
					}
				}
			}
			s.decoded = !0;
		}
		function B(e, t, n) {
			let r, i = 1;
			for (; i < 64;) r = t[e.value], r == 65280 ? i = 64 : r >> 8 == 255 ? i += r & 255 : (n[i] = r, i++), e.value++;
		}
		function V(e, t) {
			t[0] = K(e[0]), t[1] = K(e[1]), t[2] = K(e[5]), t[3] = K(e[6]), t[4] = K(e[14]), t[5] = K(e[15]), t[6] = K(e[27]), t[7] = K(e[28]), t[8] = K(e[2]), t[9] = K(e[4]), t[10] = K(e[7]), t[11] = K(e[13]), t[12] = K(e[16]), t[13] = K(e[26]), t[14] = K(e[29]), t[15] = K(e[42]), t[16] = K(e[3]), t[17] = K(e[8]), t[18] = K(e[12]), t[19] = K(e[17]), t[20] = K(e[25]), t[21] = K(e[30]), t[22] = K(e[41]), t[23] = K(e[43]), t[24] = K(e[9]), t[25] = K(e[11]), t[26] = K(e[18]), t[27] = K(e[24]), t[28] = K(e[31]), t[29] = K(e[40]), t[30] = K(e[44]), t[31] = K(e[53]), t[32] = K(e[10]), t[33] = K(e[19]), t[34] = K(e[23]), t[35] = K(e[32]), t[36] = K(e[39]), t[37] = K(e[45]), t[38] = K(e[52]), t[39] = K(e[54]), t[40] = K(e[20]), t[41] = K(e[22]), t[42] = K(e[33]), t[43] = K(e[38]), t[44] = K(e[46]), t[45] = K(e[51]), t[46] = K(e[55]), t[47] = K(e[60]), t[48] = K(e[21]), t[49] = K(e[34]), t[50] = K(e[37]), t[51] = K(e[47]), t[52] = K(e[50]), t[53] = K(e[56]), t[54] = K(e[59]), t[55] = K(e[61]), t[56] = K(e[35]), t[57] = K(e[36]), t[58] = K(e[48]), t[59] = K(e[49]), t[60] = K(e[57]), t[61] = K(e[58]), t[62] = K(e[62]), t[63] = K(e[63]);
		}
		function ne(e) {
			let t = .5 * Math.cos(3.14159 / 4), n = .5 * Math.cos(3.14159 / 16), r = .5 * Math.cos(3.14159 / 8), i = .5 * Math.cos(3 * 3.14159 / 16), a = .5 * Math.cos(15.70795 / 16), o = .5 * Math.cos(3 * 3.14159 / 8), s = .5 * Math.cos(21.99113 / 16), c = [
				,
				,
				,
				,
			], l = [
				,
				,
				,
				,
			], u = [
				,
				,
				,
				,
			], d = [
				,
				,
				,
				,
			];
			for (let f = 0; f < 8; ++f) {
				let p = f * 8;
				c[0] = r * e[p + 2], c[1] = o * e[p + 2], c[2] = r * e[p + 6], c[3] = o * e[p + 6], l[0] = n * e[p + 1] + i * e[p + 3] + a * e[p + 5] + s * e[p + 7], l[1] = i * e[p + 1] - s * e[p + 3] - n * e[p + 5] - a * e[p + 7], l[2] = a * e[p + 1] - n * e[p + 3] + s * e[p + 5] + i * e[p + 7], l[3] = s * e[p + 1] - a * e[p + 3] + i * e[p + 5] - n * e[p + 7], u[0] = t * (e[p + 0] + e[p + 4]), u[3] = t * (e[p + 0] - e[p + 4]), u[1] = c[0] + c[3], u[2] = c[1] - c[2], d[0] = u[0] + u[1], d[1] = u[3] + u[2], d[2] = u[3] - u[2], d[3] = u[0] - u[1], e[p + 0] = d[0] + l[0], e[p + 1] = d[1] + l[1], e[p + 2] = d[2] + l[2], e[p + 3] = d[3] + l[3], e[p + 4] = d[3] - l[3], e[p + 5] = d[2] - l[2], e[p + 6] = d[1] - l[1], e[p + 7] = d[0] - l[0];
			}
			for (let f = 0; f < 8; ++f) c[0] = r * e[16 + f], c[1] = o * e[16 + f], c[2] = r * e[48 + f], c[3] = o * e[48 + f], l[0] = n * e[8 + f] + i * e[24 + f] + a * e[40 + f] + s * e[56 + f], l[1] = i * e[8 + f] - s * e[24 + f] - n * e[40 + f] - a * e[56 + f], l[2] = a * e[8 + f] - n * e[24 + f] + s * e[40 + f] + i * e[56 + f], l[3] = s * e[8 + f] - a * e[24 + f] + i * e[40 + f] - n * e[56 + f], u[0] = t * (e[f] + e[32 + f]), u[3] = t * (e[f] - e[32 + f]), u[1] = c[0] + c[3], u[2] = c[1] - c[2], d[0] = u[0] + u[1], d[1] = u[3] + u[2], d[2] = u[3] - u[2], d[3] = u[0] - u[1], e[0 + f] = d[0] + l[0], e[8 + f] = d[1] + l[1], e[16 + f] = d[2] + l[2], e[24 + f] = d[3] + l[3], e[32 + f] = d[3] - l[3], e[40 + f] = d[2] - l[2], e[48 + f] = d[1] - l[1], e[56 + f] = d[0] - l[0];
		}
		function re(e) {
			for (let t = 0; t < 64; ++t) {
				let n = e[0][t], r = e[1][t], i = e[2][t];
				e[0][t] = n + 1.5747 * i, e[1][t] = n - .1873 * r - .4682 * i, e[2][t] = n + 1.8556 * r;
			}
		}
		function ie(e, t, n) {
			for (let r = 0; r < 64; ++r) t[n + r] = Be.toHalfFloat(ae(e[r]));
		}
		function ae(e) {
			return e <= 1 ? Math.sign(e) * Math.abs(e) ** 2.2 : Math.sign(e) * f ** (Math.abs(e) - 1);
		}
		function oe(e) {
			return new DataView(e.array.buffer, e.offset.value, e.size);
		}
		function se(e) {
			let t = e.viewer.buffer.slice(e.offset.value, e.offset.value + e.size), n = new Uint8Array(L(t)), r = new Uint8Array(n.length);
			return I(n), te(n, r), new DataView(r.buffer);
		}
		function ce(e) {
			let t = pn(e.array.slice(e.offset.value, e.offset.value + e.size)), n = new Uint8Array(t.length);
			return I(t), te(t, n), new DataView(n.buffer);
		}
		function le(e) {
			let r = e.viewer, i = { value: e.offset.value }, a = new Uint16Array(e.columns * e.lines * (e.inputChannels.length * e.type)), o = new Uint8Array(n), s = 0, c = Array(e.inputChannels.length);
			for (let t = 0, n = e.inputChannels.length; t < n; t++) c[t] = {}, c[t].start = s, c[t].end = c[t].start, c[t].nx = e.columns, c[t].ny = e.lines, c[t].size = e.type, s += c[t].nx * c[t].ny * c[t].size;
			let l = q(r, i), u = q(r, i);
			if (u >= n) throw Error("Something is wrong with PIZ_COMPRESSION BITMAP_SIZE");
			if (l <= u) for (let e = 0; e < u - l + 1; e++) o[e + l] = _e(r, i);
			let d = new Uint16Array(t), f = p(o, d), m = U(r, i);
			F(e.array, r, i, m, a, s);
			for (let t = 0; t < e.inputChannels.length; ++t) {
				let e = c[t];
				for (let n = 0; n < c[t].size; ++n) N(a, e.start + n, e.nx, e.size, e.ny, e.nx * e.size, f);
			}
			ee(d, a, s);
			let h = 0, g = new Uint8Array(a.buffer.byteLength);
			for (let t = 0; t < e.lines; t++) for (let t = 0; t < e.inputChannels.length; t++) {
				let e = c[t], n = e.nx * e.size, r = new Uint8Array(a.buffer, e.end * 2, n * 2);
				g.set(r, h), h += n * 2, e.end += n;
			}
			return new DataView(g.buffer);
		}
		function ue(e) {
			let t = pn(e.array.slice(e.offset.value, e.offset.value + e.size)), n = e.inputChannels.length * e.lines * e.columns * e.totalBytes, r = new ArrayBuffer(n), i = new DataView(r), a = 0, o = 0, s = [
				,
				,
				,
				,
			];
			for (let n = 0; n < e.lines; n++) for (let n = 0; n < e.inputChannels.length; n++) {
				let r = 0;
				switch (e.inputChannels[n].pixelType) {
					case 1:
						s[0] = a, s[1] = s[0] + e.columns, a = s[1] + e.columns;
						for (let n = 0; n < e.columns; ++n) {
							let e = t[s[0]++] << 8 | t[s[1]++];
							r += e, i.setUint16(o, r, !0), o += 2;
						}
						break;
					case 2:
						s[0] = a, s[1] = s[0] + e.columns, s[2] = s[1] + e.columns, a = s[2] + e.columns;
						for (let n = 0; n < e.columns; ++n) {
							let e = t[s[0]++] << 24 | t[s[1]++] << 16 | t[s[2]++] << 8;
							r += e, i.setUint32(o, r, !0), o += 4;
						}
				}
			}
			return i;
		}
		function de(e) {
			let t = e.viewer, n = { value: e.offset.value }, r = new Uint8Array(e.columns * e.lines * (e.inputChannels.length * e.type * 2)), i = {
				version: W(t, n),
				unknownUncompressedSize: W(t, n),
				unknownCompressedSize: W(t, n),
				acCompressedSize: W(t, n),
				dcCompressedSize: W(t, n),
				rleCompressedSize: W(t, n),
				rleUncompressedSize: W(t, n),
				rleRawSize: W(t, n),
				totalAcUncompressedCount: W(t, n),
				totalDcUncompressedCount: W(t, n),
				acCompression: W(t, n)
			};
			if (i.version < 2) throw Error("EXRLoader.parse: " + ze.compression + " version " + i.version + " is unsupported");
			let a = [], o = q(t, n) - 2;
			for (; o > 0;) {
				let e = fe(t.buffer, n), r = _e(t, n), i = r >> 2 & 3, s = (r >> 4) - 1, c = new Int8Array([s])[0], l = _e(t, n);
				a.push({
					name: e,
					index: c,
					type: l,
					compression: i
				}), o -= e.length + 3;
			}
			let s = ze.channels, c = Array(e.inputChannels.length);
			for (let t = 0; t < e.inputChannels.length; ++t) {
				let n = c[t] = {}, r = s[t];
				n.name = r.name, n.compression = 0, n.decoded = !1, n.type = r.pixelType, n.pLinear = r.pLinear, n.width = e.columns, n.height = e.lines;
			}
			let l = { idx: [
				,
				,
				,
			] };
			for (let t = 0; t < e.inputChannels.length; ++t) {
				let e = c[t];
				for (let n = 0; n < a.length; ++n) {
					let r = a[n];
					e.name == r.name && (e.compression = r.compression, r.index >= 0 && (l.idx[r.index] = t), e.offset = t);
				}
			}
			let u, d, f;
			if (i.acCompressedSize > 0) switch (i.acCompression) {
				case 0:
					u = new Uint16Array(i.totalAcUncompressedCount), F(e.array, t, n, i.acCompressedSize, u, i.totalAcUncompressedCount);
					break;
				case 1:
					let r = pn(e.array.slice(n.value, n.value + i.totalAcUncompressedCount));
					u = new Uint16Array(r.buffer), n.value += i.totalAcUncompressedCount;
			}
			if (i.dcCompressedSize > 0) {
				let t = {
					array: e.array,
					offset: n,
					size: i.dcCompressedSize
				};
				d = new Uint16Array(ce(t).buffer), n.value += i.dcCompressedSize;
			}
			i.rleRawSize > 0 && (f = L(pn(e.array.slice(n.value, n.value + i.rleCompressedSize)).buffer), n.value += i.rleCompressedSize);
			let p = 0, m = Array(c.length);
			for (let e = 0; e < m.length; ++e) m[e] = [];
			for (let t = 0; t < e.lines; ++t) for (let t = 0; t < c.length; ++t) m[t].push(p), p += c[t].width * e.type * 2;
			l.idx[0] !== void 0 && c[l.idx[0]] && R(l, m, c, u, d, r);
			for (let t = 0; t < c.length; ++t) {
				let n = c[t];
				if (!n.decoded) switch (n.compression) {
					case 2:
						let i = 0, a = 0;
						for (let o = 0; o < e.lines; ++o) {
							let e = m[t][i];
							for (let t = 0; t < n.width; ++t) {
								for (let t = 0; t < 2 * n.type; ++t) r[e++] = f[a + t * n.width * n.height];
								a++;
							}
							i++;
						}
						break;
					case 1:
						z(t, m, c, u, d, r);
						break;
					default: throw Error("EXRLoader.parse: unsupported channel compression");
				}
			}
			return new DataView(r.buffer);
		}
		function fe(e, t) {
			let n = new Uint8Array(e), r = 0;
			for (; n[t.value + r] != 0;) r += 1;
			let i = new TextDecoder().decode(n.slice(t.value, t.value + r));
			return t.value = t.value + r + 1, i;
		}
		function pe(e, t, n) {
			let r = new TextDecoder().decode(new Uint8Array(e).slice(t.value, t.value + n));
			return t.value += n, r;
		}
		function me(e, t) {
			return [H(e, t), U(e, t)];
		}
		function he(e, t) {
			return [U(e, t), U(e, t)];
		}
		function H(e, t) {
			let n = e.getInt32(t.value, !0);
			return t.value += 4, n;
		}
		function U(e, t) {
			let n = e.getUint32(t.value, !0);
			return t.value += 4, n;
		}
		function ge(e, t) {
			let n = e[t.value];
			return t.value += 1, n;
		}
		function _e(e, t) {
			let n = e.getUint8(t.value);
			return t.value += 1, n;
		}
		let W = function(e, t) {
			let n;
			return n = "getBigInt64" in DataView.prototype ? Number(e.getBigInt64(t.value, !0)) : e.getUint32(t.value + 4, !0) + Number(e.getUint32(t.value, !0) << 32), t.value += 8, n;
		};
		function G(e, t) {
			let n = e.getFloat32(t.value, !0);
			return t.value += 4, n;
		}
		function ve(e, t) {
			return Be.toHalfFloat(G(e, t));
		}
		function K(e) {
			let t = (e & 31744) >> 10, n = e & 1023;
			return (e >> 15 ? -1 : 1) * (t ? t === 31 ? n ? NaN : Infinity : 2 ** (t - 15) * (1 + n / 1024) : n / 1024 * 6103515625e-14);
		}
		function q(e, t) {
			let n = e.getUint16(t.value, !0);
			return t.value += 2, n;
		}
		function ye(e, t) {
			return K(q(e, t));
		}
		function be(e, t, n, r) {
			let i = n.value, a = [];
			for (; n.value < i + r - 1;) {
				let r = fe(t, n), i = H(e, n), o = _e(e, n);
				n.value += 3;
				let s = H(e, n), c = H(e, n);
				a.push({
					name: r,
					pixelType: i,
					pLinear: o,
					xSampling: s,
					ySampling: c
				});
			}
			return n.value += 1, a;
		}
		function xe(e, t) {
			return {
				redX: G(e, t),
				redY: G(e, t),
				greenX: G(e, t),
				greenY: G(e, t),
				blueX: G(e, t),
				blueY: G(e, t),
				whiteX: G(e, t),
				whiteY: G(e, t)
			};
		}
		function Se(e, t) {
			return [
				"NO_COMPRESSION",
				"RLE_COMPRESSION",
				"ZIPS_COMPRESSION",
				"ZIP_COMPRESSION",
				"PIZ_COMPRESSION",
				"PXR24_COMPRESSION",
				"B44_COMPRESSION",
				"B44A_COMPRESSION",
				"DWAA_COMPRESSION",
				"DWAB_COMPRESSION"
			][_e(e, t)];
		}
		function Ce(e, t) {
			return {
				xMin: H(e, t),
				yMin: H(e, t),
				xMax: H(e, t),
				yMax: H(e, t)
			};
		}
		function we(e, t) {
			return [
				"INCREASING_Y",
				"DECREASING_Y",
				"RANDOM_Y"
			][_e(e, t)];
		}
		function Te(e, t) {
			return ["ENVMAP_LATLONG", "ENVMAP_CUBE"][_e(e, t)];
		}
		function Ee(e, t) {
			let n = [
				"ONE_LEVEL",
				"MIPMAP_LEVELS",
				"RIPMAP_LEVELS"
			], r = ["ROUND_DOWN", "ROUND_UP"], i = U(e, t), a = U(e, t), o = _e(e, t);
			return {
				xSize: i,
				ySize: a,
				levelMode: n[o & 15],
				roundingMode: r[o >> 4]
			};
		}
		function De(e, t) {
			return [G(e, t), G(e, t)];
		}
		function Oe(e, t) {
			return [
				G(e, t),
				G(e, t),
				G(e, t)
			];
		}
		function ke(e, t, n, r, i) {
			if (r === "string" || r === "stringvector" || r === "iccProfile") return pe(t, n, i);
			if (r === "chlist") return be(e, t, n, i);
			if (r === "chromaticities") return xe(e, n);
			if (r === "compression") return Se(e, n);
			if (r === "box2i") return Ce(e, n);
			if (r === "envmap") return Te(e, n);
			if (r === "tiledesc") return Ee(e, n);
			if (r === "lineOrder") return we(e, n);
			if (r === "float") return G(e, n);
			if (r === "v2f") return De(e, n);
			if (r === "v3f") return Oe(e, n);
			if (r === "int") return H(e, n);
			if (r === "rational") return me(e, n);
			if (r === "timecode") return he(e, n);
			if (r === "preview") return n.value += i, "skipped";
			n.value += i;
		}
		function Ae(e, t) {
			let n = Math.log2(e);
			return t == "ROUND_DOWN" ? Math.floor(n) : Math.ceil(n);
		}
		function je(e, t, n) {
			let r = 0;
			switch (e.levelMode) {
				case "ONE_LEVEL":
					r = 1;
					break;
				case "MIPMAP_LEVELS":
					r = Ae(Math.max(t, n), e.roundingMode) + 1;
					break;
				case "RIPMAP_LEVELS": throw Error("THREE.EXRLoader: RIPMAP_LEVELS tiles currently unsupported.");
			}
			return r;
		}
		function Me(e, t, n, r) {
			let i = Array(e);
			for (let a = 0; a < e; a++) {
				let e = 1 << a, o = t / e | 0;
				r == "ROUND_UP" && o * e < t && (o += 1), i[a] = (Math.max(o, 1) + n - 1) / n | 0;
			}
			return i;
		}
		function Ne() {
			let e = this, t = e.offset, n = { value: 0 };
			for (let r = 0; r < e.tileCount; r++) {
				let r = H(e.viewer, t), i = H(e.viewer, t);
				t.value += 8, e.size = U(e.viewer, t);
				let a = r * e.blockWidth, o = i * e.blockHeight;
				e.columns = a + e.blockWidth > e.width ? e.width - a : e.blockWidth, e.lines = o + e.blockHeight > e.height ? e.height - o : e.blockHeight;
				let s = e.columns * e.totalBytes, c = e.size < e.lines * s ? e.uncompress(e) : oe(e);
				t.value += e.size;
				for (let t = 0; t < e.lines; t++) {
					let r = t * e.columns * e.totalBytes;
					for (let i = 0; i < e.inputChannels.length; i++) {
						let s = ze.channels[i].name, l = e.channelByteOffsets[s] * e.columns, u = e.decodeChannels[s];
						if (u === void 0) continue;
						n.value = r + l;
						let d = (e.height - (1 + o + t)) * e.outLineWidth;
						for (let t = 0; t < e.columns; t++) {
							let r = d + (t + a) * e.outputChannels + u;
							e.byteArray[r] = e.getter(c, n);
						}
					}
				}
			}
		}
		function Pe() {
			let e = this, t = e.offset, n = { value: 0 };
			for (let r = 0; r < e.height / e.blockHeight; r++) {
				let i = H(e.viewer, t) - ze.dataWindow.yMin;
				e.size = U(e.viewer, t), e.lines = i + e.blockHeight > e.height ? e.height - i : e.blockHeight;
				let a = e.columns * e.totalBytes, o = e.size < e.lines * a ? e.uncompress(e) : oe(e);
				t.value += e.size;
				for (let t = 0; t < e.blockHeight; t++) {
					let i = r * e.blockHeight, s = t + e.scanOrder(i);
					if (s >= e.height) continue;
					let c = t * a, l = (e.height - 1 - s) * e.outLineWidth;
					for (let t = 0; t < e.inputChannels.length; t++) {
						let r = ze.channels[t].name, i = e.channelByteOffsets[r] * e.columns, a = e.decodeChannels[r];
						if (a !== void 0) {
							n.value = c + i;
							for (let t = 0; t < e.columns; t++) {
								let r = l + t * e.outputChannels + a;
								e.byteArray[r] = e.getter(o, n);
							}
						}
					}
				}
			}
		}
		function Fe(e, t, n) {
			let r = {};
			if (e.getUint32(0, !0) != 20000630) throw Error("THREE.EXRLoader: Provided file doesn't appear to be in OpenEXR format.");
			r.version = e.getUint8(4);
			let i = e.getUint8(5);
			r.spec = {
				singleTile: !!(i & 2),
				longName: !!(i & 4),
				deepFormat: !!(i & 8),
				multiPart: !!(i & 16)
			}, n.value = 8;
			let a = !0;
			for (; a;) {
				let i = fe(t, n);
				if (i === "") a = !1;
				else {
					let a = fe(t, n), o = ke(e, t, n, a, U(e, n));
					o === void 0 ? console.warn(`THREE.EXRLoader: Skipped unknown header attribute type \'${a}\'.`) : r[i] = o;
				}
			}
			if (i & -7) throw console.error("THREE.EXRHeader:", r), Error("THREE.EXRLoader: Provided file is currently unsupported.");
			return r;
		}
		function J(e, t, n, r, i, a) {
			let d = {
				size: 0,
				viewer: t,
				array: n,
				offset: r,
				width: e.dataWindow.xMax - e.dataWindow.xMin + 1,
				height: e.dataWindow.yMax - e.dataWindow.yMin + 1,
				inputChannels: e.channels,
				channelByteOffsets: {},
				shouldExpand: !1,
				scanOrder: null,
				totalBytes: null,
				columns: null,
				lines: null,
				type: null,
				uncompress: null,
				getter: null,
				format: null,
				colorSpace: v
			};
			switch (e.compression) {
				case "NO_COMPRESSION":
					d.blockHeight = 1, d.uncompress = oe;
					break;
				case "RLE_COMPRESSION":
					d.blockHeight = 1, d.uncompress = se;
					break;
				case "ZIPS_COMPRESSION":
					d.blockHeight = 1, d.uncompress = ce;
					break;
				case "ZIP_COMPRESSION":
					d.blockHeight = 16, d.uncompress = ce;
					break;
				case "PIZ_COMPRESSION":
					d.blockHeight = 32, d.uncompress = le;
					break;
				case "PXR24_COMPRESSION":
					d.blockHeight = 16, d.uncompress = ue;
					break;
				case "DWAA_COMPRESSION":
					d.blockHeight = 32, d.uncompress = de;
					break;
				case "DWAB_COMPRESSION":
					d.blockHeight = 256, d.uncompress = de;
					break;
				default: throw Error("EXRLoader.parse: " + e.compression + " is unsupported");
			}
			let f = {};
			for (let t of e.channels) switch (t.name) {
				case "Y":
				case "R":
				case "G":
				case "B":
				case "A": f[t.name] = !0, d.type = t.pixelType;
			}
			let p = !1, m = !1;
			if (f.R && f.G && f.B) d.outputChannels = 4;
			else if (f.Y) d.outputChannels = 1;
			else throw Error("EXRLoader.parse: file contains unsupported data channels.");
			switch (d.outputChannels) {
				case 4:
					a == 1023 ? (p = !f.A, d.format = c, d.colorSpace = v, d.outputChannels = 4, d.decodeChannels = {
						R: 0,
						G: 1,
						B: 2,
						A: 3
					}) : a == 1030 ? (d.format = u, d.colorSpace = v, d.outputChannels = 2, d.decodeChannels = {
						R: 0,
						G: 1
					}) : a == 1028 ? (d.format = l, d.colorSpace = v, d.outputChannels = 1, d.decodeChannels = { R: 0 }) : m = !0;
					break;
				case 1:
					a == 1023 ? (p = !0, d.format = c, d.colorSpace = v, d.outputChannels = 4, d.shouldExpand = !0, d.decodeChannels = { Y: 0 }) : a == 1030 ? (d.format = u, d.colorSpace = v, d.outputChannels = 2, d.shouldExpand = !0, d.decodeChannels = { Y: 0 }) : a == 1028 ? (d.format = l, d.colorSpace = v, d.outputChannels = 1, d.decodeChannels = { Y: 0 }) : m = !0;
					break;
				default: m = !0;
			}
			if (m) throw Error("EXRLoader.parse: invalid output format for specified file.");
			if (d.type == 1) switch (i) {
				case o:
					d.getter = ye;
					break;
				case s: d.getter = q;
			}
			else if (d.type == 2) switch (i) {
				case o:
					d.getter = G;
					break;
				case s: d.getter = ve;
			}
			else throw Error("EXRLoader.parse: unsupported pixelType " + d.type + " for " + e.compression + ".");
			d.columns = d.width;
			let h = d.width * d.height * d.outputChannels;
			switch (i) {
				case o:
					d.byteArray = new Float32Array(h), p && d.byteArray.fill(1, 0, h);
					break;
				case s:
					d.byteArray = new Uint16Array(h), p && d.byteArray.fill(15360, 0, h);
					break;
				default: console.error("THREE.EXRLoader: unsupported type: ", i);
			}
			let g = 0;
			for (let t of e.channels) d.decodeChannels[t.name] !== void 0 && (d.channelByteOffsets[t.name] = g), g += t.pixelType * 2;
			if (d.totalBytes = g, d.outLineWidth = d.width * d.outputChannels, d.scanOrder = e.lineOrder === "INCREASING_Y" ? (e) => e : (e) => d.height - 1 - e, e.spec.singleTile) {
				d.blockHeight = e.tiles.ySize, d.blockWidth = e.tiles.xSize;
				let n = je(e.tiles, d.width, d.height), i = Me(n, d.width, e.tiles.xSize, e.tiles.roundingMode), a = Me(n, d.height, e.tiles.ySize, e.tiles.roundingMode);
				d.tileCount = i[0] * a[0];
				for (let e = 0; e < n; e++) for (let n = 0; n < a[e]; n++) for (let n = 0; n < i[e]; n++) W(t, r);
				d.decode = Ne.bind(d);
			} else {
				d.blockWidth = d.width;
				let e = Math.ceil(d.height / d.blockHeight);
				for (let n = 0; n < e; n++) W(t, r);
				d.decode = Pe.bind(d);
			}
			return d;
		}
		let Ie = { value: 0 }, Le = new DataView(e), Re = new Uint8Array(e), ze = Fe(Le, e, Ie), Ve = J(ze, Le, Re, Ie, this.type, this.outputFormat);
		if (Ve.decode(), Ve.shouldExpand) {
			let e = Ve.byteArray;
			if (this.outputFormat == 1023) for (let t = 0; t < e.length; t += 4) e[t + 2] = e[t + 1] = e[t];
			else if (this.outputFormat == 1030) for (let t = 0; t < e.length; t += 2) e[t + 1] = e[t];
		}
		return {
			header: ze,
			width: Ve.width,
			height: Ve.height,
			data: Ve.byteArray,
			format: Ve.format,
			colorSpace: Ve.colorSpace,
			type: this.type
		};
	}
	setDataType(e) {
		return this.type = e, this;
	}
	setOutputFormat(e) {
		return this.outputFormat = e, this;
	}
	load(e, t, n, r) {
		function a(e, n) {
			e.colorSpace = n.colorSpace, e.minFilter = i, e.magFilter = i, e.generateMipmaps = !1, e.flipY = !1, t && t(e, n);
		}
		return super.load(e, a, n, r);
	}
};
// I:/UE项目/test/static-texture-staging-20261109/tools/model-workshop/src/gray-exr-bridge.js
function Ln(e) {
	if (!(e instanceof ArrayBuffer) || e.byteLength > 83886080 || e.byteLength < 32) throw Error("EXR文件无效或超过80 MiB。");
	let t = new Uint8Array(e), n = new DataView(e);
	if (n.getUint32(0, !0) !== 20000630 || n.getUint32(4, !0) !== 2) throw Error("首版仅支持普通scanline EXR，不支持分块、深度或多部件。");
	let r = 8, i = /* @__PURE__ */ new Map(), a = () => {
		let e = r;
		for (; r < t.length && r - e <= 255 && t[r];) r++;
		if (r >= t.length || r - e > 255) throw Error("EXR属性名称无效。");
		let n = new TextDecoder().decode(t.subarray(e, r));
		return r++, n;
	};
	for (; t[r];) {
		if (r > 65536 || r >= t.length) throw Error("EXR头过大或不完整。");
		let e = a(), o = a();
		if (r + 4 > t.length) throw Error("EXR头不完整。");
		let s = n.getUint32(r, !0);
		if (r += 4, s > 4096 || r + s > t.length || i.has(e)) throw Error("EXR属性越界或重复。");
		i.set(e, {
			type: o,
			start: r,
			size: s
		}), r += s;
	}
	r++;
	let o = i.get("compression"), s = i.get("dataWindow"), c = i.get("channels");
	if (!o || o.size !== 1 || t[o.start] !== 0) throw Error("首版32位灰度EXR仅支持无压缩，请从来源导出无压缩FLOAT EXR。");
	if (!s || s.size !== 16 || s.type !== "box2i") throw Error("EXR窗口无效。");
	let l = n.getInt32(s.start, !0), u = n.getInt32(s.start + 4, !0), d = n.getInt32(s.start + 8, !0) - l + 1, f = n.getInt32(s.start + 12, !0) - u + 1;
	if (l || u || d < 1 || f < 1 || d > 2048 || f > 2048) throw Error("EXR灰度首版需要原点窗口，最大2048×2048。");
	if (!c || c.type !== "chlist") throw Error("EXR缺少通道。");
	let p = c.start, m = [];
	for (; t[p];) {
		let e = p;
		for (; p < c.start + c.size && t[p];) p++;
		let r = new TextDecoder().decode(t.subarray(e, p++));
		if (p + 16 > c.start + c.size || n.getInt32(p, !0) !== 2 || n.getInt32(p + 8, !0) !== 1 || n.getInt32(p + 12, !0) !== 1) throw Error("EXR通道必须是完整采样FLOAT32。");
		m.push(r), p += 16;
	}
	if (m.length !== 4 || new Set(m).size !== 4 || ![
		"R",
		"G",
		"B",
		"A"
	].every((e) => m.includes(e))) throw Error("首版32位EXR需要RGBA灰度（RGB同值、Alpha0–1）。");
	let h = r + f * 8;
	if (h > t.length) throw Error("EXR偏移表不完整。");
	let g = [], _ = /* @__PURE__ */ new Set(), v = d * 16;
	for (let e = 0; e < f; e++) {
		let i = n.getBigUint64(r + e * 8, !0);
		if (i > BigInt(2 ** 53 - 1)) throw Error("EXR行偏移无效。");
		let a = Number(i);
		if (a < h || a + 8 + v > t.length || n.getUint32(a + 4, !0) !== v) throw Error("EXR行长度或偏移无效。");
		let o = n.getInt32(a, !0);
		if (o < 0 || o >= f || _.has(o)) throw Error("EXR行索引重复或越界。");
		_.add(o), g.push([a, a + 8 + v]);
	}
	if (g.sort((e, t) => e[0] - t[0]), g.some((e, t) => t && e[0] < g[t - 1][1])) throw Error("EXR行数据重叠。");
	return {
		width: d,
		height: f
	};
}
function Rn(e) {
	let t = Ln(e), n = new In().setDataType(o).parse(e);
	if (n.width !== t.width || n.height !== t.height || !(n.data instanceof Float32Array) || n.data.length !== t.width * t.height * 4) throw Error("EXR解码尺寸不符。");
	let r = new Float32Array(t.width * t.height), i = new Float32Array(r.length);
	for (let e = 0; e < r.length; e++) {
		let a = ((t.height - 1 - Math.floor(e / t.width)) * t.width + e % t.width) * 4, o = n.data[a], s = n.data[a + 1], c = n.data[a + 2], l = n.data[a + 3];
		if (![
			o,
			s,
			c,
			l
		].every(Number.isFinite) || o !== s || o !== c || l < 0 || l > 1) throw Error("32位灰度EXR须为有限RGB同值且Alpha在0–1；未丢弃颜色或透明度。");
		r[e] = o, i[e] = l;
	}
	return {
		...t,
		values: r,
		...i.some((e) => e !== 1) ? { alphaValues: i } : {}
	};
}
async function zn(e, t, n, r) {
	if (!(e instanceof Float32Array) || e.length !== t * n || t < 1 || n < 1 || t > 2048 || n > 2048 || !Number.isInteger(t) || !Number.isInteger(n) || e.some((e) => !Number.isFinite(e))) throw Error("32位EXR数值或尺寸无效。");
	if (r && (!(r instanceof Float32Array) || r.length !== e.length || r.some((e) => !Number.isFinite(e) || e < 0 || e > 1))) throw Error("EXR Alpha无效。");
	let i = new Float32Array(e.length * 4);
	for (let a = 0; a < e.length; a++) {
		let o = ((n - 1 - Math.floor(a / t)) * t + a % t) * 4;
		i[o] = i[o + 1] = i[o + 2] = e[a], i[o + 3] = r?.[a] ?? 1;
	}
	let a = new Ve(i, t, n, c, o);
	try {
		return await new gn().parse(a, {
			type: o,
			compression: 0
		});
	} finally {
		a.dispose();
	}
}
export { Rn as decodeGrayEXR, zn as encodeGrayEXR, Ln as inspectGrayEXR };
