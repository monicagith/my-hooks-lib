var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/hooks/useToggle/index.tsx
var useToggle_exports = {};
__export(useToggle_exports, {
  default: () => useToggle_default
});
module.exports = __toCommonJS(useToggle_exports);
var import_react = require("react");
var useToggle = (defaultValue = false) => {
  const [value, setValue] = (0, import_react.useState)(defaultValue);
  const toggle = (0, import_react.useCallback)(() => setValue((prev) => !prev), []);
  const setTrue = (0, import_react.useCallback)(() => setValue(true), []);
  const setFalse = (0, import_react.useCallback)(() => setValue(false), []);
  return { value, toggle, setTrue, setFalse };
};
var useToggle_default = useToggle;
