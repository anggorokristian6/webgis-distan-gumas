var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_RTRWK_1 = new ol.format.GeoJSON();
var features_RTRWK_1 = format_RTRWK_1.readFeatures(json_RTRWK_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RTRWK_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RTRWK_1.addFeatures(features_RTRWK_1);
var lyr_RTRWK_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RTRWK_1, 
                style: style_RTRWK_1,
                popuplayertitle: 'RTRWK',
                interactive: true,
    title: 'RTRWK<br />\
    <img src="styles/legend/RTRWK_1_0.png" /> APL - Kawasan Pertanian<br />\
    <img src="styles/legend/RTRWK_1_1.png" /> HP - Kawasan Pertanian<br />\
    <img src="styles/legend/RTRWK_1_2.png" /> HPK - Kawasan Pertanian<br />\
    <img src="styles/legend/RTRWK_1_3.png" /> HPT - Kawasan Pertanian<br />\
    <img src="styles/legend/RTRWK_1_4.png" /> Hutan Produksi (HP)<br />\
    <img src="styles/legend/RTRWK_1_5.png" /> Kawasan Industri<br />\
    <img src="styles/legend/RTRWK_1_6.png" /> Kawasan Pertambangan<br />\
    <img src="styles/legend/RTRWK_1_7.png" /> Kawasan Pertanian Tanaman Pangan<br />\
    <img src="styles/legend/RTRWK_1_8.png" /> Permukiman Pedesaan<br />\
    <img src="styles/legend/RTRWK_1_9.png" /> Permukiman Perkotaan<br />\
    <img src="styles/legend/RTRWK_1_10.png" /> Sempadan Sungai dan Danau<br />' });
var format_Kelerengan_2 = new ol.format.GeoJSON();
var features_Kelerengan_2 = format_Kelerengan_2.readFeatures(json_Kelerengan_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Kelerengan_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Kelerengan_2.addFeatures(features_Kelerengan_2);
var lyr_Kelerengan_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Kelerengan_2, 
                style: style_Kelerengan_2,
                popuplayertitle: 'Kelerengan',
                interactive: true,
    title: 'Kelerengan<br />\
    <img src="styles/legend/Kelerengan_2_0.png" /> 0 % - 8 %<br />\
    <img src="styles/legend/Kelerengan_2_1.png" /> 8 % - 15 %<br />\
    <img src="styles/legend/Kelerengan_2_2.png" /> 15 % - 25 %<br />' });
var format_Jenis_Tanah_3 = new ol.format.GeoJSON();
var features_Jenis_Tanah_3 = format_Jenis_Tanah_3.readFeatures(json_Jenis_Tanah_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Jenis_Tanah_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Jenis_Tanah_3.addFeatures(features_Jenis_Tanah_3);
var lyr_Jenis_Tanah_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Jenis_Tanah_3, 
                style: style_Jenis_Tanah_3,
                popuplayertitle: 'Jenis_Tanah',
                interactive: true,
    title: 'Jenis_Tanah<br />\
    <img src="styles/legend/Jenis_Tanah_3_0.png" /> Glei Humus<br />\
    <img src="styles/legend/Jenis_Tanah_3_1.png" /> Latosol<br />\
    <img src="styles/legend/Jenis_Tanah_3_2.png" /> Podsol<br />\
    <img src="styles/legend/Jenis_Tanah_3_3.png" /> Podsolik<br />\
    <img src="styles/legend/Jenis_Tanah_3_4.png" /> Podsolik Merah Kuning<br />' });
var format_Kawasan_Hutan_4 = new ol.format.GeoJSON();
var features_Kawasan_Hutan_4 = format_Kawasan_Hutan_4.readFeatures(json_Kawasan_Hutan_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Kawasan_Hutan_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Kawasan_Hutan_4.addFeatures(features_Kawasan_Hutan_4);
var lyr_Kawasan_Hutan_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Kawasan_Hutan_4, 
                style: style_Kawasan_Hutan_4,
                popuplayertitle: 'Kawasan_Hutan',
                interactive: true,
    title: 'Kawasan_Hutan<br />\
    <img src="styles/legend/Kawasan_Hutan_4_0.png" /> APL<br />\
    <img src="styles/legend/Kawasan_Hutan_4_1.png" /> HP<br />\
    <img src="styles/legend/Kawasan_Hutan_4_2.png" /> HPK<br />\
    <img src="styles/legend/Kawasan_Hutan_4_3.png" /> Tahura<br />\
    <img src="styles/legend/Kawasan_Hutan_4_4.png" /> Tubuh Air<br />' });
var format_Kelapa_Sawit_5 = new ol.format.GeoJSON();
var features_Kelapa_Sawit_5 = format_Kelapa_Sawit_5.readFeatures(json_Kelapa_Sawit_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Kelapa_Sawit_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Kelapa_Sawit_5.addFeatures(features_Kelapa_Sawit_5);
var lyr_Kelapa_Sawit_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Kelapa_Sawit_5, 
                style: style_Kelapa_Sawit_5,
                popuplayertitle: 'Kelapa_Sawit',
                interactive: true,
                title: '<img src="styles/legend/Kelapa_Sawit_5.png" /> Kelapa_Sawit'
            });
var format_Karet_6 = new ol.format.GeoJSON();
var features_Karet_6 = format_Karet_6.readFeatures(json_Karet_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Karet_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Karet_6.addFeatures(features_Karet_6);
var lyr_Karet_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Karet_6, 
                style: style_Karet_6,
                popuplayertitle: 'Karet',
                interactive: true,
                title: '<img src="styles/legend/Karet_6.png" /> Karet'
            });
var format_Tanaman_Pangan_7 = new ol.format.GeoJSON();
var features_Tanaman_Pangan_7 = format_Tanaman_Pangan_7.readFeatures(json_Tanaman_Pangan_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Tanaman_Pangan_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Tanaman_Pangan_7.addFeatures(features_Tanaman_Pangan_7);
var lyr_Tanaman_Pangan_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Tanaman_Pangan_7, 
                style: style_Tanaman_Pangan_7,
                popuplayertitle: 'Tanaman_Pangan',
                interactive: true,
    title: 'Tanaman_Pangan<br />\
    <img src="styles/legend/Tanaman_Pangan_7_0.png" /> Jagung Hibrida<br />\
    <img src="styles/legend/Tanaman_Pangan_7_1.png" /> Jagung Manis<br />\
    <img src="styles/legend/Tanaman_Pangan_7_2.png" /> Padi Ladang<br />\
    <img src="styles/legend/Tanaman_Pangan_7_3.png" /> Singkong<br />' });
var format_Tanaman_Hortikultura_8 = new ol.format.GeoJSON();
var features_Tanaman_Hortikultura_8 = format_Tanaman_Hortikultura_8.readFeatures(json_Tanaman_Hortikultura_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Tanaman_Hortikultura_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Tanaman_Hortikultura_8.addFeatures(features_Tanaman_Hortikultura_8);
var lyr_Tanaman_Hortikultura_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Tanaman_Hortikultura_8, 
                style: style_Tanaman_Hortikultura_8,
                popuplayertitle: 'Tanaman_Hortikultura',
                interactive: true,
    title: 'Tanaman_Hortikultura<br />\
    <img src="styles/legend/Tanaman_Hortikultura_8_0.png" /> Bayam<br />\
    <img src="styles/legend/Tanaman_Hortikultura_8_1.png" /> Belimbing<br />\
    <img src="styles/legend/Tanaman_Hortikultura_8_2.png" /> Cabai<br />\
    <img src="styles/legend/Tanaman_Hortikultura_8_3.png" /> Daun Bawang<br />\
    <img src="styles/legend/Tanaman_Hortikultura_8_4.png" /> Kacang Panjang<br />\
    <img src="styles/legend/Tanaman_Hortikultura_8_5.png" /> Kangkung<br />\
    <img src="styles/legend/Tanaman_Hortikultura_8_6.png" /> Kastela<br />\
    <img src="styles/legend/Tanaman_Hortikultura_8_7.png" /> Nenas<br />\
    <img src="styles/legend/Tanaman_Hortikultura_8_8.png" /> Okra<br />\
    <img src="styles/legend/Tanaman_Hortikultura_8_9.png" /> Pisang<br />\
    <img src="styles/legend/Tanaman_Hortikultura_8_10.png" /> Sawi<br />\
    <img src="styles/legend/Tanaman_Hortikultura_8_11.png" /> Terong<br />\
    <img src="styles/legend/Tanaman_Hortikultura_8_12.png" /> Timun<br />\
    <img src="styles/legend/Tanaman_Hortikultura_8_13.png" /> Tomat<br />' });
var format_KP2B_9 = new ol.format.GeoJSON();
var features_KP2B_9 = format_KP2B_9.readFeatures(json_KP2B_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KP2B_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KP2B_9.addFeatures(features_KP2B_9);
var lyr_KP2B_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KP2B_9, 
                style: style_KP2B_9,
                popuplayertitle: 'KP2B',
                interactive: true,
    title: 'KP2B<br />\
    <img src="styles/legend/KP2B_9_0.png" /> LBS<br />\
    <img src="styles/legend/KP2B_9_1.png" /> LCP2B<br />\
    <img src="styles/legend/KP2B_9_2.png" /> LP2B<br />' });
var format_Cetak_Sawah_10 = new ol.format.GeoJSON();
var features_Cetak_Sawah_10 = format_Cetak_Sawah_10.readFeatures(json_Cetak_Sawah_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Cetak_Sawah_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Cetak_Sawah_10.addFeatures(features_Cetak_Sawah_10);
var lyr_Cetak_Sawah_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Cetak_Sawah_10, 
                style: style_Cetak_Sawah_10,
                popuplayertitle: 'Cetak_Sawah',
                interactive: true,
                title: '<img src="styles/legend/Cetak_Sawah_10.png" /> Cetak_Sawah'
            });
var format_SID_Cetak_Sawah_11 = new ol.format.GeoJSON();
var features_SID_Cetak_Sawah_11 = format_SID_Cetak_Sawah_11.readFeatures(json_SID_Cetak_Sawah_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SID_Cetak_Sawah_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SID_Cetak_Sawah_11.addFeatures(features_SID_Cetak_Sawah_11);
var lyr_SID_Cetak_Sawah_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SID_Cetak_Sawah_11, 
                style: style_SID_Cetak_Sawah_11,
                popuplayertitle: 'SID_Cetak_Sawah',
                interactive: true,
                title: '<img src="styles/legend/SID_Cetak_Sawah_11.png" /> SID_Cetak_Sawah'
            });
var format_Batas_Kecamatan_12 = new ol.format.GeoJSON();
var features_Batas_Kecamatan_12 = format_Batas_Kecamatan_12.readFeatures(json_Batas_Kecamatan_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Batas_Kecamatan_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Batas_Kecamatan_12.addFeatures(features_Batas_Kecamatan_12);
var lyr_Batas_Kecamatan_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Batas_Kecamatan_12, 
                style: style_Batas_Kecamatan_12,
                popuplayertitle: 'Batas_Kecamatan',
                interactive: true,
                title: '<img src="styles/legend/Batas_Kecamatan_12.png" /> Batas_Kecamatan'
            });
var format_Batas_Desa_13 = new ol.format.GeoJSON();
var features_Batas_Desa_13 = format_Batas_Desa_13.readFeatures(json_Batas_Desa_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Batas_Desa_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Batas_Desa_13.addFeatures(features_Batas_Desa_13);
var lyr_Batas_Desa_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Batas_Desa_13, 
                style: style_Batas_Desa_13,
                popuplayertitle: 'Batas_Desa',
                interactive: true,
                title: '<img src="styles/legend/Batas_Desa_13.png" /> Batas_Desa'
            });
var format_Peternakan_14 = new ol.format.GeoJSON();
var features_Peternakan_14 = format_Peternakan_14.readFeatures(json_Peternakan_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Peternakan_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Peternakan_14.addFeatures(features_Peternakan_14);
var lyr_Peternakan_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Peternakan_14, 
                style: style_Peternakan_14,
                popuplayertitle: 'Peternakan',
                interactive: true,
    title: 'Peternakan<br />\
    <img src="styles/legend/Peternakan_14_0.png" /> Ayam Buras<br />\
    <img src="styles/legend/Peternakan_14_1.png" /> Ayam Petelur<br />\
    <img src="styles/legend/Peternakan_14_2.png" /> Babi<br />\
    <img src="styles/legend/Peternakan_14_3.png" /> Bebek<br />\
    <img src="styles/legend/Peternakan_14_4.png" /> Sapi<br />' });
var format_BPP_Distan_15 = new ol.format.GeoJSON();
var features_BPP_Distan_15 = format_BPP_Distan_15.readFeatures(json_BPP_Distan_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BPP_Distan_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BPP_Distan_15.addFeatures(features_BPP_Distan_15);
var lyr_BPP_Distan_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BPP_Distan_15, 
                style: style_BPP_Distan_15,
                popuplayertitle: 'BPP_Distan',
                interactive: true,
                title: '<img src="styles/legend/BPP_Distan_15.png" /> BPP_Distan'
            });
var format_Kantor_dan_UPT_Distan_16 = new ol.format.GeoJSON();
var features_Kantor_dan_UPT_Distan_16 = format_Kantor_dan_UPT_Distan_16.readFeatures(json_Kantor_dan_UPT_Distan_16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Kantor_dan_UPT_Distan_16 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Kantor_dan_UPT_Distan_16.addFeatures(features_Kantor_dan_UPT_Distan_16);
var lyr_Kantor_dan_UPT_Distan_16 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Kantor_dan_UPT_Distan_16, 
                style: style_Kantor_dan_UPT_Distan_16,
                popuplayertitle: 'Kantor_dan_UPT_Distan',
                interactive: true,
    title: 'Kantor_dan_UPT_Distan<br />\
    <img src="styles/legend/Kantor_dan_UPT_Distan_16_0.png" /> DINAS<br />\
    <img src="styles/legend/Kantor_dan_UPT_Distan_16_1.png" /> UPTD<br />' });
var group_BatasAdministrasi = new ol.layer.Group({
                                layers: [lyr_Batas_Kecamatan_12,lyr_Batas_Desa_13,],
                                fold: 'close',
                                title: 'Batas Administrasi'});
var group_PerencanaandanPengembanganPertanian = new ol.layer.Group({
                                layers: [lyr_KP2B_9,lyr_Cetak_Sawah_10,lyr_SID_Cetak_Sawah_11,],
                                fold: 'close',
                                title: 'Perencanaan dan Pengembangan Pertanian'});
var group_TanamanPangandanHortikultura = new ol.layer.Group({
                                layers: [lyr_Tanaman_Pangan_7,lyr_Tanaman_Hortikultura_8,],
                                fold: 'close',
                                title: 'Tanaman Pangan dan Hortikultura'});
var group_Perkebunan = new ol.layer.Group({
                                layers: [lyr_Kelapa_Sawit_5,lyr_Karet_6,],
                                fold: 'close',
                                title: 'Perkebunan'});
var group_Lainnya = new ol.layer.Group({
                                layers: [lyr_RTRWK_1,lyr_Kelerengan_2,lyr_Jenis_Tanah_3,lyr_Kawasan_Hutan_4,],
                                fold: 'close',
                                title: 'Lainnya'});

lyr_GoogleSatellite_0.setVisible(true);lyr_RTRWK_1.setVisible(true);lyr_Kelerengan_2.setVisible(true);lyr_Jenis_Tanah_3.setVisible(true);lyr_Kawasan_Hutan_4.setVisible(true);lyr_Kelapa_Sawit_5.setVisible(true);lyr_Karet_6.setVisible(true);lyr_Tanaman_Pangan_7.setVisible(true);lyr_Tanaman_Hortikultura_8.setVisible(true);lyr_KP2B_9.setVisible(true);lyr_Cetak_Sawah_10.setVisible(true);lyr_SID_Cetak_Sawah_11.setVisible(true);lyr_Batas_Kecamatan_12.setVisible(true);lyr_Batas_Desa_13.setVisible(true);lyr_Peternakan_14.setVisible(true);lyr_BPP_Distan_15.setVisible(true);lyr_Kantor_dan_UPT_Distan_16.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,group_Lainnya,group_Perkebunan,group_TanamanPangandanHortikultura,group_PerencanaandanPengembanganPertanian,group_BatasAdministrasi,lyr_Peternakan_14,lyr_BPP_Distan_15,lyr_Kantor_dan_UPT_Distan_16];
lyr_RTRWK_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'NOTHPR': 'NOTHPR', 'Shape_Length': 'Shape_Length', 'Shape_Area': 'Shape_Area', });
lyr_Kelerengan_2.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'JENIS_LRG': 'JENIS_LRG', 'KLAS_LRG': 'KLAS_LRG', 'BOBOT_LRG': 'BOBOT_LRG', 'Shape_Length': 'Shape_Length', 'Shape_Area': 'Shape_Area', });
lyr_Jenis_Tanah_3.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'JENIS_TNH': 'JENIS_TNH', 'KLAS_TNH': 'KLAS_TNH', 'BOBOT_TNH': 'BOBOT_TNH', 'Shape_Length': 'Shape_Length', 'Shape_Area': 'Shape_Area', });
lyr_Kawasan_Hutan_4.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Kode_Prov': 'Kode_Prov', 'KODE': 'KODE', 'Shape_Length': 'Shape_Length', 'Shape_Area': 'Shape_Area', });
lyr_Kelapa_Sawit_5.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'SHAPE_Length': 'SHAPE_Length', 'SHAPE_Area': 'SHAPE_Area', 'Kecamatan': 'Kecamatan', 'Status': 'Status', 'Umur': 'Umur', 'Mutasi': 'Mutasi', 'Luas_CEA': 'Luas_CEA', });
lyr_Karet_6.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'SHAPE_Length': 'SHAPE_Length', 'SHAPE_Area': 'SHAPE_Area', 'Kecamatan': 'Kecamatan', 'Jenis_Tnman': 'Jenis_Tnman', 'Luas_CEA': 'Luas_CEA', });
lyr_Tanaman_Pangan_7.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'SHAPE_Length': 'SHAPE_Length', 'SHAPE_Area': 'SHAPE_Area', 'Kecamatan': 'Kecamatan', 'Desa': 'Desa', 'Poktan': 'Poktan', 'Komoditas': 'Komoditas', 'Luas_CEA': 'Luas_CEA', 'Tanam_T25_I': 'Tanam_T25_I', 'Ton_T25_I': 'Ton_T25_I', 'Tanam_T25_II': 'Tanam_T25_II', 'Ton_T25_II': 'Ton_T25_II', });
lyr_Tanaman_Hortikultura_8.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Kecamatan': 'Kecamatan', 'Desa': 'Desa', 'Poktan': 'Poktan', 'Komoditas': 'Komoditas', 'Luas_CEA': 'Luas_CEA', 'Tanam_T25_I': 'Tanam_T25_I', 'Ton_T25_I': 'Ton_T25_I', 'Tanam_T25_II': 'Tanam_T25_II', 'Ton_T25_II': 'Ton_T25_II', 'SHAPE_Length': 'SHAPE_Length', 'SHAPE_Area': 'SHAPE_Area', });
lyr_KP2B_9.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'SHAPE_Length': 'SHAPE_Length', 'SHAPE_Area': 'SHAPE_Area', 'Kecamatan': 'Kecamatan', 'Nama': 'Nama', 'Luas_CEA': 'Luas_CEA', });
lyr_Cetak_Sawah_10.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'SHAPE_Length': 'SHAPE_Length', 'SHAPE_Area': 'SHAPE_Area', 'Kecamatan': 'Kecamatan', 'Desa': 'Desa', 'Poktan': 'Poktan', 'Tahun_CSR': 'Tahun_CSR', 'Luas_CEA': 'Luas_CEA', });
lyr_SID_Cetak_Sawah_11.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'SHAPE_Length': 'SHAPE_Length', 'SHAPE_Area': 'SHAPE_Area', 'Kecamatan': 'Kecamatan', 'Desa': 'Desa', 'Poktan': 'Poktan', 'Tahun_SID': 'Tahun_SID', 'Luas_CEA': 'Luas_CEA', });
lyr_Batas_Kecamatan_12.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'WADMKC': 'WADMKC', 'Shape_Length': 'Shape_Length', 'Shape_Area': 'Shape_Area', });
lyr_Batas_Desa_13.set('fieldAliases', {'OBJECTID_1': 'OBJECTID_1', 'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'UUPP': 'UUPP', 'LUAS': 'LUAS', 'Shape_Length': 'Shape_Length', 'Shape_Area': 'Shape_Area', });
lyr_Peternakan_14.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Kecamatan': 'Kecamatan', 'Desa_Kelur': 'Desa_Kelur', 'Nama': 'Nama', 'Ternak': 'Ternak', 'Populasi': 'Populasi', 'X': 'X', 'Y': 'Y', });
lyr_BPP_Distan_15.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Id': 'Id', 'Name': 'Name', 'Kantor': 'Kantor', 'Koordinato': 'Koordinato', 'No_HP': 'No_HP', });
lyr_Kantor_dan_UPT_Distan_16.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Id': 'Id', 'Name': 'Name', 'Kantor': 'Kantor', });
lyr_RTRWK_1.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'NOTHPR': 'TextEdit', 'Shape_Length': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_Kelerengan_2.set('fieldImages', {'OBJECTID': 'TextEdit', 'JENIS_LRG': 'TextEdit', 'KLAS_LRG': 'Range', 'BOBOT_LRG': 'TextEdit', 'Shape_Length': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_Jenis_Tanah_3.set('fieldImages', {'OBJECTID': 'TextEdit', 'JENIS_TNH': 'TextEdit', 'KLAS_TNH': 'Range', 'BOBOT_TNH': 'TextEdit', 'Shape_Length': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_Kawasan_Hutan_4.set('fieldImages', {'OBJECTID': 'TextEdit', 'Kode_Prov': 'TextEdit', 'KODE': 'TextEdit', 'Shape_Length': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_Kelapa_Sawit_5.set('fieldImages', {'OBJECTID': 'TextEdit', 'SHAPE_Length': 'TextEdit', 'SHAPE_Area': 'TextEdit', 'Kecamatan': 'TextEdit', 'Status': 'TextEdit', 'Umur': 'TextEdit', 'Mutasi': 'TextEdit', 'Luas_CEA': 'TextEdit', });
lyr_Karet_6.set('fieldImages', {'OBJECTID': 'TextEdit', 'SHAPE_Length': 'TextEdit', 'SHAPE_Area': 'TextEdit', 'Kecamatan': 'TextEdit', 'Jenis_Tnman': 'TextEdit', 'Luas_CEA': 'TextEdit', });
lyr_Tanaman_Pangan_7.set('fieldImages', {'OBJECTID': 'TextEdit', 'SHAPE_Length': 'TextEdit', 'SHAPE_Area': 'TextEdit', 'Kecamatan': 'TextEdit', 'Desa': 'TextEdit', 'Poktan': 'TextEdit', 'Komoditas': 'TextEdit', 'Luas_CEA': 'TextEdit', 'Tanam_T25_I': 'TextEdit', 'Ton_T25_I': 'TextEdit', 'Tanam_T25_II': 'TextEdit', 'Ton_T25_II': 'TextEdit', });
lyr_Tanaman_Hortikultura_8.set('fieldImages', {'OBJECTID': 'TextEdit', 'Kecamatan': 'TextEdit', 'Desa': 'TextEdit', 'Poktan': 'TextEdit', 'Komoditas': 'TextEdit', 'Luas_CEA': 'TextEdit', 'Tanam_T25_I': 'TextEdit', 'Ton_T25_I': 'TextEdit', 'Tanam_T25_II': 'TextEdit', 'Ton_T25_II': 'TextEdit', 'SHAPE_Length': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_KP2B_9.set('fieldImages', {'OBJECTID': 'TextEdit', 'SHAPE_Length': 'TextEdit', 'SHAPE_Area': 'TextEdit', 'Kecamatan': 'TextEdit', 'Nama': 'TextEdit', 'Luas_CEA': 'TextEdit', });
lyr_Cetak_Sawah_10.set('fieldImages', {'OBJECTID': '', 'SHAPE_Length': '', 'SHAPE_Area': '', 'Kecamatan': '', 'Desa': '', 'Poktan': '', 'Tahun_CSR': '', 'Luas_CEA': '', });
lyr_SID_Cetak_Sawah_11.set('fieldImages', {'OBJECTID': 'TextEdit', 'SHAPE_Length': 'TextEdit', 'SHAPE_Area': 'TextEdit', 'Kecamatan': 'TextEdit', 'Desa': 'TextEdit', 'Poktan': 'TextEdit', 'Tahun_SID': 'TextEdit', 'Luas_CEA': 'TextEdit', });
lyr_Batas_Kecamatan_12.set('fieldImages', {'OBJECTID': 'TextEdit', 'WADMKC': 'TextEdit', 'Shape_Length': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_Batas_Desa_13.set('fieldImages', {'OBJECTID_1': 'TextEdit', 'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDPBPS': 'TextEdit', 'KDPKAB': 'TextEdit', 'KDPPUM': 'TextEdit', 'LUASWH': 'TextEdit', 'TIPADM': 'TextEdit', 'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADKC': 'TextEdit', 'WIADKK': 'TextEdit', 'WIADPR': 'TextEdit', 'WIADKD': 'TextEdit', 'UUPP': 'TextEdit', 'LUAS': 'TextEdit', 'Shape_Length': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_Peternakan_14.set('fieldImages', {'OBJECTID': 'TextEdit', 'Kecamatan': 'TextEdit', 'Desa_Kelur': 'TextEdit', 'Nama': 'TextEdit', 'Ternak': 'TextEdit', 'Populasi': 'TextEdit', 'X': 'TextEdit', 'Y': 'TextEdit', });
lyr_BPP_Distan_15.set('fieldImages', {'OBJECTID': 'TextEdit', 'Id': 'Range', 'Name': 'TextEdit', 'Kantor': 'TextEdit', 'Koordinato': 'TextEdit', 'No_HP': 'TextEdit', });
lyr_Kantor_dan_UPT_Distan_16.set('fieldImages', {'OBJECTID': 'TextEdit', 'Id': 'Range', 'Name': 'TextEdit', 'Kantor': 'TextEdit', });
lyr_RTRWK_1.set('fieldLabels', {'OBJECTID': 'no label', 'NAMOBJ': 'inline label - always visible', 'NOTHPR': 'inline label - always visible', 'Shape_Length': 'no label', 'Shape_Area': 'no label', });
lyr_Kelerengan_2.set('fieldLabels', {'OBJECTID': 'no label', 'JENIS_LRG': 'inline label - always visible', 'KLAS_LRG': 'inline label - always visible', 'BOBOT_LRG': 'inline label - always visible', 'Shape_Length': 'no label', 'Shape_Area': 'no label', });
lyr_Jenis_Tanah_3.set('fieldLabels', {'OBJECTID': 'no label', 'JENIS_TNH': 'inline label - always visible', 'KLAS_TNH': 'inline label - always visible', 'BOBOT_TNH': 'inline label - always visible', 'Shape_Length': 'no label', 'Shape_Area': 'no label', });
lyr_Kawasan_Hutan_4.set('fieldLabels', {'OBJECTID': 'no label', 'Kode_Prov': 'no label', 'KODE': 'no label', 'Shape_Length': 'no label', 'Shape_Area': 'no label', });
lyr_Kelapa_Sawit_5.set('fieldLabels', {'OBJECTID': 'no label', 'SHAPE_Length': 'no label', 'SHAPE_Area': 'no label', 'Kecamatan': 'no label', 'Status': 'inline label - always visible', 'Umur': 'inline label - always visible', 'Mutasi': 'inline label - always visible', 'Luas_CEA': 'inline label - always visible', });
lyr_Karet_6.set('fieldLabels', {'OBJECTID': 'no label', 'SHAPE_Length': 'no label', 'SHAPE_Area': 'no label', 'Kecamatan': 'no label', 'Jenis_Tnman': 'inline label - always visible', 'Luas_CEA': 'inline label - always visible', });
lyr_Tanaman_Pangan_7.set('fieldLabels', {'OBJECTID': 'no label', 'SHAPE_Length': 'no label', 'SHAPE_Area': 'no label', 'Kecamatan': 'no label', 'Desa': 'inline label - always visible', 'Poktan': 'inline label - always visible', 'Komoditas': 'inline label - always visible', 'Luas_CEA': 'inline label - always visible', 'Tanam_T25_I': 'inline label - always visible', 'Ton_T25_I': 'inline label - always visible', 'Tanam_T25_II': 'inline label - always visible', 'Ton_T25_II': 'inline label - always visible', });
lyr_Tanaman_Hortikultura_8.set('fieldLabels', {'OBJECTID': 'no label', 'Kecamatan': 'no label', 'Desa': 'inline label - always visible', 'Poktan': 'inline label - always visible', 'Komoditas': 'inline label - always visible', 'Luas_CEA': 'inline label - always visible', 'Tanam_T25_I': 'inline label - always visible', 'Ton_T25_I': 'inline label - always visible', 'Tanam_T25_II': 'inline label - always visible', 'Ton_T25_II': 'inline label - always visible', 'SHAPE_Length': 'no label', 'SHAPE_Area': 'no label', });
lyr_KP2B_9.set('fieldLabels', {'OBJECTID': 'no label', 'SHAPE_Length': 'no label', 'SHAPE_Area': 'no label', 'Kecamatan': 'no label', 'Nama': 'inline label - always visible', 'Luas_CEA': 'no label', });
lyr_Cetak_Sawah_10.set('fieldLabels', {'OBJECTID': 'no label', 'SHAPE_Length': 'no label', 'SHAPE_Area': 'no label', 'Kecamatan': 'no label', 'Desa': 'inline label - always visible', 'Poktan': 'inline label - always visible', 'Tahun_CSR': 'inline label - always visible', 'Luas_CEA': 'inline label - always visible', });
lyr_SID_Cetak_Sawah_11.set('fieldLabels', {'OBJECTID': 'no label', 'SHAPE_Length': 'no label', 'SHAPE_Area': 'no label', 'Kecamatan': 'no label', 'Desa': 'inline label - always visible', 'Poktan': 'inline label - always visible', 'Tahun_SID': 'inline label - always visible', 'Luas_CEA': 'inline label - always visible', });
lyr_Batas_Kecamatan_12.set('fieldLabels', {'OBJECTID': 'no label', 'WADMKC': 'no label', 'Shape_Length': 'no label', 'Shape_Area': 'no label', });
lyr_Batas_Desa_13.set('fieldLabels', {'OBJECTID_1': 'no label', 'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'KDBBPS': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDPBPS': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'LUASWH': 'no label', 'TIPADM': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'WIADKC': 'no label', 'WIADKK': 'no label', 'WIADPR': 'no label', 'WIADKD': 'no label', 'UUPP': 'no label', 'LUAS': 'no label', 'Shape_Length': 'no label', 'Shape_Area': 'no label', });
lyr_Peternakan_14.set('fieldLabels', {'OBJECTID': 'no label', 'Kecamatan': 'no label', 'Desa_Kelur': 'inline label - always visible', 'Nama': 'inline label - always visible', 'Ternak': 'inline label - always visible', 'Populasi': 'inline label - always visible', 'X': 'no label', 'Y': 'no label', });
lyr_BPP_Distan_15.set('fieldLabels', {'OBJECTID': 'no label', 'Id': 'no label', 'Name': 'inline label - always visible', 'Kantor': 'inline label - always visible', 'Koordinato': 'inline label - always visible', 'No_HP': 'inline label - always visible', });
lyr_Kantor_dan_UPT_Distan_16.set('fieldLabels', {'OBJECTID': 'no label', 'Id': 'no label', 'Name': 'inline label - always visible', 'Kantor': 'inline label - always visible', });
lyr_Kantor_dan_UPT_Distan_16.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});