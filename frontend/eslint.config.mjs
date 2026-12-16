import { FlatCompat } from "@eslint/eslintrc";
import path from "node:path";

const compat = new FlatCompat({ baseDirectory: path.resolve(import.meta.dirname) });

const eslintConfig = [...compat.extends("next/core-web-vitals", "next/typescript")];

export default eslintConfig;
