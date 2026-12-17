let r;
var s = (o) => {
    if (!r) {
        const e = o.forwardRef(({color: n = "currentColor", size: l = 24, ...t}, i) => {
            return o.createElement("svg", {ref: i, xmlns: "http://www.w3.org/2000/svg", width: l, height: l, viewBox: "0 0 24 24", fill: "none", stroke: n, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...t}, o.createElement("path", {d: "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"}));
        });
        e.displayName = "Tool",r = e;
    }
    return r;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, s as default };