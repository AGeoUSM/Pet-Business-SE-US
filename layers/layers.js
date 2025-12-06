var wms_layers = [];


        var lyr_WorldTopoMap_0 = new ol.layer.Tile({
            'title': 'World Topo Map',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://services.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_PetCompaniesandBusinessSEUS_1 = new ol.format.GeoJSON();
var features_PetCompaniesandBusinessSEUS_1 = format_PetCompaniesandBusinessSEUS_1.readFeatures(json_PetCompaniesandBusinessSEUS_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PetCompaniesandBusinessSEUS_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PetCompaniesandBusinessSEUS_1.addFeatures(features_PetCompaniesandBusinessSEUS_1);
var lyr_PetCompaniesandBusinessSEUS_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PetCompaniesandBusinessSEUS_1, 
                style: style_PetCompaniesandBusinessSEUS_1,
                popuplayertitle: 'Pet Companies and Business SE US',
                interactive: true,
    title: 'Pet Companies and Business SE US<br />\
    <img src="styles/legend/PetCompaniesandBusinessSEUS_1_0.png" /> 0 - 20000<br />\
    <img src="styles/legend/PetCompaniesandBusinessSEUS_1_1.png" /> 20000 - 40000<br />\
    <img src="styles/legend/PetCompaniesandBusinessSEUS_1_2.png" /> 40000 - 60000<br />\
    <img src="styles/legend/PetCompaniesandBusinessSEUS_1_3.png" /> 60000 - 80000<br />\
    <img src="styles/legend/PetCompaniesandBusinessSEUS_1_4.png" /> 80000 - 100000<br />' });

lyr_WorldTopoMap_0.setVisible(true);lyr_PetCompaniesandBusinessSEUS_1.setVisible(true);
var layersList = [lyr_WorldTopoMap_0,lyr_PetCompaniesandBusinessSEUS_1];
lyr_PetCompaniesandBusinessSEUS_1.set('fieldAliases', {'ESRI_PID': 'ESRI_PID', 'CONAME': 'CONAME', 'STREET': 'STREET', 'CITY': 'CITY', 'STATE': 'STATE', 'STATE_NAME': 'STATE_NAME', 'ZIP': 'ZIP', 'ZIP4': 'ZIP4', 'SIC_ALL': 'SIC_ALL', 'SIC': 'SIC', 'NAICS_ALL': 'NAICS_ALL', 'NAICS': 'NAICS', 'NAICS_SECT': 'NAICS_SECT', 'SALESVOL': 'SALESVOL', 'EMPNUM': 'EMPNUM', 'PLACETYPE': 'PLACETYPE', 'HQNAME': 'HQNAME', 'CORP_PRNT': 'CORP_PRNT', 'SQFOOTAGE': 'SQFOOTAGE', 'MIN_SQFT': 'MIN_SQFT', 'MAX_SQFT': 'MAX_SQFT', 'AFFILIATE': 'AFFILIATE', 'BRAND': 'BRAND', 'LOC_CONF': 'LOC_CONF', 'SOURCE': 'SOURCE', });
lyr_PetCompaniesandBusinessSEUS_1.set('fieldImages', {'ESRI_PID': 'TextEdit', 'CONAME': 'TextEdit', 'STREET': 'TextEdit', 'CITY': 'TextEdit', 'STATE': 'TextEdit', 'STATE_NAME': 'TextEdit', 'ZIP': 'TextEdit', 'ZIP4': 'TextEdit', 'SIC_ALL': 'TextEdit', 'SIC': 'TextEdit', 'NAICS_ALL': 'TextEdit', 'NAICS': 'TextEdit', 'NAICS_SECT': 'TextEdit', 'SALESVOL': 'TextEdit', 'EMPNUM': 'TextEdit', 'PLACETYPE': 'TextEdit', 'HQNAME': 'TextEdit', 'CORP_PRNT': 'TextEdit', 'SQFOOTAGE': 'TextEdit', 'MIN_SQFT': 'TextEdit', 'MAX_SQFT': 'TextEdit', 'AFFILIATE': 'TextEdit', 'BRAND': 'TextEdit', 'LOC_CONF': 'TextEdit', 'SOURCE': 'TextEdit', });
lyr_PetCompaniesandBusinessSEUS_1.set('fieldLabels', {'ESRI_PID': 'no label', 'CONAME': 'no label', 'STREET': 'header label - visible with data', 'CITY': 'header label - visible with data', 'STATE': 'header label - visible with data', 'STATE_NAME': 'header label - visible with data', 'ZIP': 'header label - visible with data', 'ZIP4': 'no label', 'SIC_ALL': 'no label', 'SIC': 'no label', 'NAICS_ALL': 'no label', 'NAICS': 'no label', 'NAICS_SECT': 'no label', 'SALESVOL': 'header label - visible with data', 'EMPNUM': 'no label', 'PLACETYPE': 'no label', 'HQNAME': 'no label', 'CORP_PRNT': 'no label', 'SQFOOTAGE': 'no label', 'MIN_SQFT': 'no label', 'MAX_SQFT': 'no label', 'AFFILIATE': 'no label', 'BRAND': 'no label', 'LOC_CONF': 'no label', 'SOURCE': 'no label', });
lyr_PetCompaniesandBusinessSEUS_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});