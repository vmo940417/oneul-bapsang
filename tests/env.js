// 모든 검사가 함께 쓰는 경로. 화면 사진과 임시 파일은 tests/out(저장소에 올리지 않음)에 모은다
const path=require('path'),fs=require('fs');
global.ROOT=path.resolve(__dirname,'..');global.OUT=path.join(__dirname,'out');
fs.mkdirSync(OUT,{recursive:true});process.chdir(OUT);
