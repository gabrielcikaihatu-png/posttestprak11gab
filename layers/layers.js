var wms_layers = [];


        var lyr_ESRIGraydark_0 = new ol.layer.Tile({
            'title': 'ESRI Gray (dark)',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://services.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_skor_akhir_1 = new ol.format.GeoJSON();
var features_skor_akhir_1 = format_skor_akhir_1.readFeatures(json_skor_akhir_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_skor_akhir_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_skor_akhir_1.addFeatures(features_skor_akhir_1);
var lyr_skor_akhir_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_skor_akhir_1, 
                style: style_skor_akhir_1,
                popuplayertitle: 'skor_akhir',
                interactive: true,
    title: 'skor_akhir<br />\
    <img src="styles/legend/skor_akhir_1_0.png" /> 8 - 8<br />\
    <img src="styles/legend/skor_akhir_1_1.png" /> 8 - 9<br />\
    <img src="styles/legend/skor_akhir_1_2.png" /> 9 - 10<br />\
    <img src="styles/legend/skor_akhir_1_3.png" /> 10 - 11<br />\
    <img src="styles/legend/skor_akhir_1_4.png" /> 11 - 13<br />' });
var format_1AdministrasiWPCinere_2 = new ol.format.GeoJSON();
var features_1AdministrasiWPCinere_2 = format_1AdministrasiWPCinere_2.readFeatures(json_1AdministrasiWPCinere_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_1AdministrasiWPCinere_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_1AdministrasiWPCinere_2.addFeatures(features_1AdministrasiWPCinere_2);
var lyr_1AdministrasiWPCinere_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_1AdministrasiWPCinere_2, 
                style: style_1AdministrasiWPCinere_2,
                popuplayertitle: '1. Administrasi WP Cinere',
                interactive: true,
    title: '1. Administrasi WP Cinere<br />\
    <img src="styles/legend/1AdministrasiWPCinere_2_0.png" /> <br />\
    <img src="styles/legend/1AdministrasiWPCinere_2_1.png" /> Cinere<br />\
    <img src="styles/legend/1AdministrasiWPCinere_2_2.png" /> Gandul<br />\
    <img src="styles/legend/1AdministrasiWPCinere_2_3.png" /> Pangkalanjari Baru<br />\
    <img src="styles/legend/1AdministrasiWPCinere_2_4.png" /> Pangkalanjati<br />' });

lyr_ESRIGraydark_0.setVisible(true);lyr_skor_akhir_1.setVisible(true);lyr_1AdministrasiWPCinere_2.setVisible(true);
var layersList = [lyr_ESRIGraydark_0,lyr_skor_akhir_1,lyr_1AdministrasiWPCinere_2];
lyr_skor_akhir_1.set('fieldAliases', {'fid': 'fid', 'DN': 'DN', 'skor_leren': 'skor_leren', 'fid_2': 'fid_2', 'ID': 'ID', 'ELEV': 'ELEV', 'skor_tingg': 'skor_tingg', 'id_2': 'id_2', 'curah': 'curah', 'skor_curah': 'skor_curah', 'skor_akhir': 'skor_akhir', });
lyr_1AdministrasiWPCinere_2.set('fieldAliases', {'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'WADMKD': 'WADMKD', 'WADMKC': 'WADMKC', 'Jml_Pnddk': 'Jml_Pnddk', });
lyr_skor_akhir_1.set('fieldImages', {'fid': 'TextEdit', 'DN': 'TextEdit', 'skor_leren': 'TextEdit', 'fid_2': 'TextEdit', 'ID': 'TextEdit', 'ELEV': 'TextEdit', 'skor_tingg': 'TextEdit', 'id_2': 'TextEdit', 'curah': 'TextEdit', 'skor_curah': 'TextEdit', 'skor_akhir': 'TextEdit', });
lyr_1AdministrasiWPCinere_2.set('fieldImages', {'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'WADMKD': 'TextEdit', 'WADMKC': 'TextEdit', 'Jml_Pnddk': 'TextEdit', });
lyr_skor_akhir_1.set('fieldLabels', {'fid': 'no label', 'DN': 'no label', 'skor_leren': 'no label', 'fid_2': 'no label', 'ID': 'no label', 'ELEV': 'no label', 'skor_tingg': 'no label', 'id_2': 'no label', 'curah': 'no label', 'skor_curah': 'no label', 'skor_akhir': 'no label', });
lyr_1AdministrasiWPCinere_2.set('fieldLabels', {'Shape_Leng': 'no label', 'Shape_Area': 'no label', 'WADMKD': 'no label', 'WADMKC': 'no label', 'Jml_Pnddk': 'no label', });
lyr_1AdministrasiWPCinere_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});