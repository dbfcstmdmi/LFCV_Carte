var wms_layers = [];

var lyr_BDORTHOderniresphotosariennesL93_0 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://data.geopf.fr/wms-r/wms?",
                              attributions: ' ',
                              params: {
                                "LAYERS": "ORTHOIMAGERY.ORTHOPHOTOS.BDORTHO",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'BDORTHO (dernières photos aériennes) L93',
                            popuplayertitle: 'BDORTHO (dernières photos aériennes) L93',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_BDORTHOderniresphotosariennesL93_0, 0]);
var format_Communes_LaFourche_ColDevaux_1 = new ol.format.GeoJSON();
var features_Communes_LaFourche_ColDevaux_1 = format_Communes_LaFourche_ColDevaux_1.readFeatures(json_Communes_LaFourche_ColDevaux_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Communes_LaFourche_ColDevaux_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Communes_LaFourche_ColDevaux_1.addFeatures(features_Communes_LaFourche_ColDevaux_1);
var lyr_Communes_LaFourche_ColDevaux_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Communes_LaFourche_ColDevaux_1, 
                style: style_Communes_LaFourche_ColDevaux_1,
                popuplayertitle: 'Communes_LaFourche_ColDevaux',
                interactive: true,
                title: '<img src="styles/legend/Communes_LaFourche_ColDevaux_1.png" /> Communes_LaFourche_ColDevaux'
            });
var format_Batiments_LFCV_2 = new ol.format.GeoJSON();
var features_Batiments_LFCV_2 = format_Batiments_LFCV_2.readFeatures(json_Batiments_LFCV_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Batiments_LFCV_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Batiments_LFCV_2.addFeatures(features_Batiments_LFCV_2);
var lyr_Batiments_LFCV_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Batiments_LFCV_2, 
                style: style_Batiments_LFCV_2,
                popuplayertitle: 'Batiments_LFCV',
                interactive: true,
                title: '<img src="styles/legend/Batiments_LFCV_2.png" /> Batiments_LFCV'
            });
var format_CoucheOA_3 = new ol.format.GeoJSON();
var features_CoucheOA_3 = format_CoucheOA_3.readFeatures(json_CoucheOA_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CoucheOA_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CoucheOA_3.addFeatures(features_CoucheOA_3);
var lyr_CoucheOA_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CoucheOA_3, 
                style: style_CoucheOA_3,
                popuplayertitle: 'Couche-OA',
                interactive: true,
                title: '<img src="styles/legend/CoucheOA_3.png" /> Couche-OA'
            });
var format_Projet_Modifie_Axe3_2_4 = new ol.format.GeoJSON();
var features_Projet_Modifie_Axe3_2_4 = format_Projet_Modifie_Axe3_2_4.readFeatures(json_Projet_Modifie_Axe3_2_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Projet_Modifie_Axe3_2_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Projet_Modifie_Axe3_2_4.addFeatures(features_Projet_Modifie_Axe3_2_4);
var lyr_Projet_Modifie_Axe3_2_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Projet_Modifie_Axe3_2_4, 
                style: style_Projet_Modifie_Axe3_2_4,
                popuplayertitle: 'Projet_Modifie_Axe3_2',
                interactive: true,
                title: '<img src="styles/legend/Projet_Modifie_Axe3_2_4.png" /> Projet_Modifie_Axe3_2'
            });

lyr_BDORTHOderniresphotosariennesL93_0.setVisible(true);lyr_Communes_LaFourche_ColDevaux_1.setVisible(true);lyr_Batiments_LFCV_2.setVisible(true);lyr_CoucheOA_3.setVisible(true);lyr_Projet_Modifie_Axe3_2_4.setVisible(true);
var layersList = [lyr_BDORTHOderniresphotosariennesL93_0,lyr_Communes_LaFourche_ColDevaux_1,lyr_Batiments_LFCV_2,lyr_CoucheOA_3,lyr_Projet_Modifie_Axe3_2_4];
lyr_Communes_LaFourche_ColDevaux_1.set('fieldAliases', {'ID': 'ID', 'NOM_COMM': 'NOM_COMM', 'INSEE_COMM': 'INSEE_COMM', 'STATUT': 'STATUT', 'X_COMMUNE': 'X_COMMUNE', 'Y_COMMUNE': 'Y_COMMUNE', 'SUPERFICIE': 'SUPERFICIE', 'POPULATION': 'POPULATION', 'INSEE_ARR': 'INSEE_ARR', 'NOM_DEPT': 'NOM_DEPT', 'INSEE_DEPT': 'INSEE_DEPT', 'NOM_REGION': 'NOM_REGION', 'INSEE_REG': 'INSEE_REG', 'auxiliary_storage_labeling_positionx': 'auxiliary_storage_labeling_positionx', 'auxiliary_storage_labeling_positiony': 'auxiliary_storage_labeling_positiony', 'auxiliary_storage_labeling_lineanchorpercent': 'auxiliary_storage_labeling_lineanchorpercent', 'auxiliary_storage_labeling_lineanchorclipping': 'auxiliary_storage_labeling_lineanchorclipping', 'auxiliary_storage_labeling_lineanchortype': 'auxiliary_storage_labeling_lineanchortype', 'auxiliary_storage_labeling_lineanchortextpoint': 'auxiliary_storage_labeling_lineanchortextpoint', });
lyr_Batiments_LFCV_2.set('fieldAliases', {'ID': 'ID', 'NATURE': 'NATURE', 'USAGE1': 'USAGE1', 'USAGE2': 'USAGE2', 'LEGER': 'LEGER', 'ETAT': 'ETAT', 'DATE_CREAT': 'DATE_CREAT', 'DATE_MAJ': 'DATE_MAJ', 'DATE_APP': 'DATE_APP', 'DATE_CONF': 'DATE_CONF', 'SOURCE': 'SOURCE', 'ID_SOURCE': 'ID_SOURCE', 'PREC_PLANI': 'PREC_PLANI', 'PREC_ALTI': 'PREC_ALTI', 'NB_LOGTS': 'NB_LOGTS', 'NB_ETAGES': 'NB_ETAGES', 'MAT_MURS': 'MAT_MURS', 'MAT_TOITS': 'MAT_TOITS', 'HAUTEUR': 'HAUTEUR', 'Z_MIN_SOL': 'Z_MIN_SOL', 'Z_MIN_TOIT': 'Z_MIN_TOIT', 'Z_MAX_TOIT': 'Z_MAX_TOIT', 'Z_MAX_SOL': 'Z_MAX_SOL', 'ORIGIN_BAT': 'ORIGIN_BAT', 'APP_FF': 'APP_FF', });
lyr_CoucheOA_3.set('fieldAliases', {'id': 'id', 'TYPE': 'TYPE', 'NUMERO': 'NUMERO', 'NOM': 'NOM', });
lyr_Projet_Modifie_Axe3_2_4.set('fieldAliases', {'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_Communes_LaFourche_ColDevaux_1.set('fieldImages', {'ID': 'TextEdit', 'NOM_COMM': 'TextEdit', 'INSEE_COMM': 'TextEdit', 'STATUT': 'TextEdit', 'X_COMMUNE': 'Range', 'Y_COMMUNE': 'Range', 'SUPERFICIE': 'TextEdit', 'POPULATION': 'Range', 'INSEE_ARR': 'TextEdit', 'NOM_DEPT': 'TextEdit', 'INSEE_DEPT': 'TextEdit', 'NOM_REGION': 'TextEdit', 'INSEE_REG': 'TextEdit', 'auxiliary_storage_labeling_positionx': 'Hidden', 'auxiliary_storage_labeling_positiony': 'Hidden', 'auxiliary_storage_labeling_lineanchorpercent': '', 'auxiliary_storage_labeling_lineanchorclipping': '', 'auxiliary_storage_labeling_lineanchortype': '', 'auxiliary_storage_labeling_lineanchortextpoint': '', });
lyr_Batiments_LFCV_2.set('fieldImages', {'ID': 'TextEdit', 'NATURE': 'TextEdit', 'USAGE1': 'TextEdit', 'USAGE2': 'TextEdit', 'LEGER': 'TextEdit', 'ETAT': 'TextEdit', 'DATE_CREAT': 'TextEdit', 'DATE_MAJ': 'TextEdit', 'DATE_APP': 'DateTime', 'DATE_CONF': 'DateTime', 'SOURCE': 'TextEdit', 'ID_SOURCE': 'TextEdit', 'PREC_PLANI': 'TextEdit', 'PREC_ALTI': 'TextEdit', 'NB_LOGTS': 'Range', 'NB_ETAGES': 'Range', 'MAT_MURS': 'TextEdit', 'MAT_TOITS': 'TextEdit', 'HAUTEUR': 'TextEdit', 'Z_MIN_SOL': 'TextEdit', 'Z_MIN_TOIT': 'TextEdit', 'Z_MAX_TOIT': 'TextEdit', 'Z_MAX_SOL': 'TextEdit', 'ORIGIN_BAT': 'TextEdit', 'APP_FF': 'TextEdit', });
lyr_CoucheOA_3.set('fieldImages', {'id': 'TextEdit', 'TYPE': 'TextEdit', 'NUMERO': 'TextEdit', 'NOM': 'TextEdit', });
lyr_Projet_Modifie_Axe3_2_4.set('fieldImages', {'Name': 'TextEdit', 'descriptio': 'TextEdit', 'timestamp': 'TextEdit', 'begin': 'TextEdit', 'end': 'TextEdit', 'altitudeMo': 'TextEdit', 'tessellate': 'TextEdit', 'extrude': 'TextEdit', 'visibility': 'TextEdit', 'drawOrder': 'TextEdit', 'icon': 'TextEdit', });
lyr_Communes_LaFourche_ColDevaux_1.set('fieldLabels', {'ID': 'no label', 'NOM_COMM': 'no label', 'INSEE_COMM': 'no label', 'STATUT': 'no label', 'X_COMMUNE': 'no label', 'Y_COMMUNE': 'no label', 'SUPERFICIE': 'no label', 'POPULATION': 'no label', 'INSEE_ARR': 'no label', 'NOM_DEPT': 'no label', 'INSEE_DEPT': 'no label', 'NOM_REGION': 'no label', 'INSEE_REG': 'no label', 'auxiliary_storage_labeling_lineanchorpercent': 'no label', 'auxiliary_storage_labeling_lineanchorclipping': 'no label', 'auxiliary_storage_labeling_lineanchortype': 'no label', 'auxiliary_storage_labeling_lineanchortextpoint': 'no label', });
lyr_Batiments_LFCV_2.set('fieldLabels', {'ID': 'no label', 'NATURE': 'no label', 'USAGE1': 'no label', 'USAGE2': 'no label', 'LEGER': 'no label', 'ETAT': 'no label', 'DATE_CREAT': 'no label', 'DATE_MAJ': 'no label', 'DATE_APP': 'no label', 'DATE_CONF': 'no label', 'SOURCE': 'no label', 'ID_SOURCE': 'no label', 'PREC_PLANI': 'no label', 'PREC_ALTI': 'no label', 'NB_LOGTS': 'no label', 'NB_ETAGES': 'no label', 'MAT_MURS': 'no label', 'MAT_TOITS': 'no label', 'HAUTEUR': 'no label', 'Z_MIN_SOL': 'no label', 'Z_MIN_TOIT': 'no label', 'Z_MAX_TOIT': 'no label', 'Z_MAX_SOL': 'no label', 'ORIGIN_BAT': 'no label', 'APP_FF': 'no label', });
lyr_CoucheOA_3.set('fieldLabels', {'id': 'no label', 'TYPE': 'no label', 'NUMERO': 'no label', 'NOM': 'no label', });
lyr_Projet_Modifie_Axe3_2_4.set('fieldLabels', {'Name': 'no label', 'descriptio': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMo': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_Projet_Modifie_Axe3_2_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});