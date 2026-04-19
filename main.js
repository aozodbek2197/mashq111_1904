// Takrorlanmas substring
function longest(s) {
    let set = new Set(), l=0, res=0;

    for (let r=0;r<s.length;r++) {
        while (set.has(s[r])) set.delete(s[l++]);
        set.add(s[r]);
        res = Math.max(res, r-l+1);
    }
    return res;
}
// Stack implementatsiya
class Stack {
    constructor(){ this.s=[]; }
    push(x){ this.s.push(x); }
    pop(){ return this.s.pop(); }
    top(){ return this.s.at(-1); }
}
