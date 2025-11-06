var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_world_coordinates_1 = new ol.format.GeoJSON();
var features_world_coordinates_1 = format_world_coordinates_1.readFeatures(json_world_coordinates_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_world_coordinates_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_world_coordinates_1.addFeatures(features_world_coordinates_1);
var lyr_world_coordinates_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_world_coordinates_1, 
                style: style_world_coordinates_1,
                popuplayertitle: 'world_coordinates',
                interactive: true,
                title: '<img src="styles/legend/world_coordinates_1.png" /> world_coordinates'
            });
var format_wo_2 = new ol.format.GeoJSON();
var features_wo_2 = format_wo_2.readFeatures(json_wo_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_wo_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_wo_2.addFeatures(features_wo_2);
var lyr_wo_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_wo_2, 
                style: style_wo_2,
                popuplayertitle: 'wo',
                interactive: true,
                title: '<img src="styles/legend/wo_2.png" /> wo'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_world_coordinates_1.setVisible(true);lyr_wo_2.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_world_coordinates_1,lyr_wo_2];
lyr_world_coordinates_1.set('fieldAliases', {'Code': 'Code', 'Country': 'Country', 'latitude': 'latitude', 'longitude': 'longitude', });
lyr_wo_2.set('fieldAliases', {'Code': 'Code', 'Country': 'Country', 'latitude': 'latitude', 'longitude': 'longitude', });
lyr_world_coordinates_1.set('fieldImages', {'Code': '', 'Country': '', 'latitude': '', 'longitude': '', });
lyr_wo_2.set('fieldImages', {'Code': '', 'Country': '', 'latitude': '', 'longitude': '', });
lyr_world_coordinates_1.set('fieldLabels', {'Code': 'no label', 'Country': 'no label', 'latitude': 'no label', 'longitude': 'no label', });
lyr_wo_2.set('fieldLabels', {'Code': 'no label', 'Country': 'no label', 'latitude': 'no label', 'longitude': 'no label', });
lyr_wo_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});