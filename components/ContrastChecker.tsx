import { useState } from "react";
import { HexColorPicker, HexColorInput } from "react-colorful";

function luminance(hex: string) {
  const values = [1,3,5].map(start => {
    const value = parseInt(hex.slice(start,start+2),16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return values[0] * 0.2126 + values[1] * 0.7152 + values[2] * 0.0722;
}
function ColorField({label,value,change}:{label:string;value:string;change:(value:string)=>void}) {
  return <fieldset><legend>{label}</legend><HexColorPicker color={value} onChange={change}/>
    <label>Hex color<HexColorInput aria-label={label+" hex color"} color={value} onChange={change} prefixed /></label></fieldset>;
}
function Result({ratio,threshold}:{ratio:number;threshold:number}) {
  const passed = ratio >= threshold;
  return <td><span className={passed ? "contrast-pass" : "contrast-fail"}><span aria-hidden="true">{passed ? "✓" : "✕"}</span> {passed ? "Pass" : "Fail"}</span> · {threshold}:1</td>;
}
export function ContrastChecker() {
  const [ink,setInk]=useState("#29213a"),[paper,setPaper]=useState("#f7f1ff");
  const a=luminance(ink),b=luminance(paper),ratio=(Math.max(a,b)+.05)/(Math.min(a,b)+.05);
  return <div className="gradient-contrast"><div className="contrast-pickers"><ColorField label="Text" value={ink} change={setInk}/><ColorField label="Background" value={paper} change={setPaper}/></div>
    <div className="contrast-specimen" style={{background:paper,color:ink}}><strong>Aa</strong><span>Sample text on your background</span></div>
    <div aria-live="polite"><h2>{ratio.toFixed(2)}:1 contrast ratio</h2><table><thead><tr><th>WCAG level</th><th>Normal text</th><th>Large text</th></tr></thead><tbody>{[["AA",4.5,3],["AAA",7,4.5]].map(([level,normal,large])=><tr key={level}><th>{level}</th><Result ratio={ratio} threshold={Number(normal)}/><Result ratio={ratio} threshold={Number(large)}/></tr>)}</tbody></table></div>
    <p>Large text starts at 24 CSS pixels, or about 18.7 CSS pixels for bold text.</p></div>;
}
