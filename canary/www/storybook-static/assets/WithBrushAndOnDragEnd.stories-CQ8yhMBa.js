import{R as t}from"./iframe-Dn-P4C4b.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-lclZ4hlZ.js";import{B as p}from"./BarChart-CurK_dQZ.js";import{X as l}from"./XAxis-CGhu9Dom.js";import{Y as h}from"./YAxis-Cw0I_J2z.js";import{B as x}from"./Brush-DlnB5rRG.js";import{B as c}from"./Bar-Bqe8r410.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BVfzFVaj.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DHjjKko5.js";import"./index-zYZ61GKi.js";import"./index-xVvqbyeM.js";import"./RechartsWrapper-CUqIpORd.js";import"./axisSelectors-DiKJVfiZ.js";import"./viewport-BfQ3vbbl.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CJcWazaW.js";import"./index-nWrtEOy6.js";import"./renderedTicksSlice-DhAHgMh4.js";import"./index-GRfQviNQ.js";import"./fillDefinitions-DsmNljdA.js";import"./CartesianChart-Do0H44z-.js";import"./chartDataContext-BYEb4ZS_.js";import"./CategoricalChart-BdziIOr-.js";import"./CartesianAxis-RdgllVM4.js";import"./tags-1ets24TJ.js";import"./Layer-B1XSgnxX.js";import"./Text-y8OGF28z.js";import"./ZIndexLayer-3ghLatDp.js";import"./Label-trZnBa1K.js";import"./types-BlV2UogT.js";import"./getTicks-Czf2zrwJ.js";import"./zoomAnimationRegistry-CHEdjLiE.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BhZHNgT7.js";import"./Rectangle-DwYsxLsJ.js";import"./useAnimationId-20sPPX_W.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-QEMpW4pw.js";import"./tooltipContext-CqYxU0-n.js";import"./ErrorBarContext-DppSCOqr.js";import"./activeRowSelectors-BFiEsH77.js";import"./activeStyles-0yAqR5mp.js";import"./SetGraphicalItem-DoHi5NCy.js";import"./getZIndexFromUnknown-CxXNV4yt.js";import"./useEffectiveDataKey-C3m_zu8b.js";const ht={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,m]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:d=>{m(d)}}),t.createElement(c,{dataKey:"value"}))))}},xt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: () => {
    const [dragIndexes, setDragIndexes] = React.useState<BrushStartEndIndex>({
      startIndex: 0,
      endIndex: dateWithValueData.length - 1
    });
    return (
      // Calc compensates for the text above the chart
      <div style={{
        width: '100%',
        height: 'calc(100% - 84px)'
      }}>
        <div>
          Start index:
          {dragIndexes.startIndex}
        </div>
        <div>
          End index:
          {dragIndexes.endIndex}
        </div>
        <ResponsiveContainer>
          <BarChart data={dateWithValueData}>
            <XAxis dataKey="value" />
            <YAxis />
            <Brush dataKey="name" height={30} onDragEnd={indexes => {
              setDragIndexes(indexes as BrushStartEndIndex);
            }} />
            <Bar dataKey="value" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    );
  }
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,xt as __namedExportsOrder,ht as default};
