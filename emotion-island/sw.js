// 情緒島 Service Worker（由 scripts/pwa-postbuild.mjs 在每次建置時產生，請勿直接修改 dist/sw.js）
const BUILD_ID = '0a50ada98a6c04';
const PRECACHE = 'ei-precache-' + BUILD_ID;
const RUNTIME = 'ei-runtime';
const PRECACHE_URLS = [
  "/emotion-island/",
  "/emotion-island/_expo/static/js/web/index-fe675bba196fd138d90cc2eef2dd8f71.js",
  "/emotion-island/_expo/static/js/web/three-b83b661adb038d75237bcdc4df79a108.js",
  "/emotion-island/assets/assets/cards/ai_a2_chest.6542c976e022ed8ccb903b49be1810fa.png",
  "/emotion-island/assets/assets/cards/ai_a2_drink.28d6bd6b1cb0b033094c0ad8d281b4ef.png",
  "/emotion-island/assets/assets/cards/ai_a2_find.43f50ffa84bc6b6a6d4ba3e1215a49b3.png",
  "/emotion-island/assets/assets/cards/ai_a2_flower.9c5acdd8d4baf68b1c0211f607292ba9.png",
  "/emotion-island/assets/assets/cards/ai_a2_hug.be22081f2804819744c5c6381d95ea56.png",
  "/emotion-island/assets/assets/cards/ai_a2_pat.99e87b86b363d4caa7a76b70ce79f275.png",
  "/emotion-island/assets/assets/cards/ai_a2_shoulder.1680e36b51f52daaf0a48066ba64ba63.png",
  "/emotion-island/assets/assets/cards/ai_a2_smell.c875db0343d0c96102b480e5d7b2161a.png",
  "/emotion-island/assets/assets/cards/ai_a2_stroke.2892efebfaf2ad21f33465d4de29b2f6.png",
  "/emotion-island/assets/assets/cards/ai_b_cheer.c10138afbecb354f49531ef6ff2098cb.png",
  "/emotion-island/assets/assets/cards/ai_b_cry.a5ffc4430dc3339eb968df8c969fa7c1.png",
  "/emotion-island/assets/assets/cards/ai_b_fight.6434e5424a30df6eabdb4a1726e818e8.png",
  "/emotion-island/assets/assets/cards/ai_b_hide.31d44e7d32e40029cc8a4b8ff53857c9.png",
  "/emotion-island/assets/assets/cards/ai_b_jump.0ccf677d11deb78e9c1b9067a27f0d1a.png",
  "/emotion-island/assets/assets/cards/ai_b_laugh.47a8814cbaff7efd085fc4d6841172a9.png",
  "/emotion-island/assets/assets/cards/ai_b_loud.c43e5baae1d6e97cfe068b3a31e8e09e.png",
  "/emotion-island/assets/assets/cards/ai_b_roll.9e44b06f1c390b97e8eca353a61a979e.png",
  "/emotion-island/assets/assets/cards/ai_b_run.2ac2d7035342d22446b1d02d81dd73d4.png",
  "/emotion-island/assets/assets/cards/ai_b_scold.d9d81e798207eeeb6c2f1a18a20d334c.png",
  "/emotion-island/assets/assets/cards/ai_b_scream.90af8dbe215e488eab984bd8a583f5f2.png",
  "/emotion-island/assets/assets/cards/ai_b_throw.ae1c621dc1919828ef6d11bb3dffe64f.png",
  "/emotion-island/assets/assets/cards/ai_c3_fell.83bee91ff0b3b8c8b9d6d38a40900bbb.png",
  "/emotion-island/assets/assets/cards/ai_c3_momleft.c277d5b61a71b7b0d50be65af542b96b.png",
  "/emotion-island/assets/assets/cards/ai_c3_toybroke.035c88d1fa416e7a4107d9e87ed014bc.png",
  "/emotion-island/assets/assets/cards/ai_e3_birthday.7768c609258becf147d3f760b65e8425.png",
  "/emotion-island/assets/assets/cards/ai_e3_fireworks.a7bd0857ce8d6171ad0fe2698ea7624e.png",
  "/emotion-island/assets/assets/cards/ai_e3_park.cc98c5446b1782a9ef8add0e6e0c4999.png",
  "/emotion-island/assets/assets/cards/ai_f_angry_boy.90595735e19a0185649c26fc0fc02ace.png",
  "/emotion-island/assets/assets/cards/ai_f_angry_girl.ff27de6169b7674c20108e2d20a29fe9.png",
  "/emotion-island/assets/assets/cards/ai_f_bored_boy.381054780eae317169cfc3ee4749a464.png",
  "/emotion-island/assets/assets/cards/ai_f_bored_girl.660a8827da36ebeda23eaf9ad24a171b.png",
  "/emotion-island/assets/assets/cards/ai_f_calm_boy.3d0d09b5d482aa111d57304655f06cdf.png",
  "/emotion-island/assets/assets/cards/ai_f_calm_girl.e8d55147dce8c6008f156696e0e9ce39.png",
  "/emotion-island/assets/assets/cards/ai_f_disgust_boy.73b3660e34536307ffa55294c9eaf9d4.png",
  "/emotion-island/assets/assets/cards/ai_f_disgust_girl.9b6222bf75fb72f9f78a12c8f1585d96.png",
  "/emotion-island/assets/assets/cards/ai_f_excited_boy.079b0053d0a0f0e3c183d4c712e9332b.png",
  "/emotion-island/assets/assets/cards/ai_f_excited_girl.ffa885173ba12b71e03921779d7a87c3.png",
  "/emotion-island/assets/assets/cards/ai_f_fear_boy.29aecba365da050ab64a69d4be28d624.png",
  "/emotion-island/assets/assets/cards/ai_f_fear_girl.be5857893b149b917ca9a201f19964d6.png",
  "/emotion-island/assets/assets/cards/ai_f_happy_boy.2219091dc49b06789a560370dc61c403.png",
  "/emotion-island/assets/assets/cards/ai_f_happy_girl.10a71e7674a5fcbd23d26e916350c4e9.png",
  "/emotion-island/assets/assets/cards/ai_f_sad_boy.e3c92717cabc020da724047502d49402.png",
  "/emotion-island/assets/assets/cards/ai_f_sad_girl.fe8d177401f2dc76e92d8032b194ce28.png",
  "/emotion-island/assets/assets/cards/ai_f_shy_boy.74497c8f0dd674559c63dd483ae40688.png",
  "/emotion-island/assets/assets/cards/ai_f_shy_girl.199531d21975772791802d9dc839a0e9.png",
  "/emotion-island/assets/assets/cards/ai_f_surprise_boy.1c78f216f86b90ab1fdbcd984f0f4edf.png",
  "/emotion-island/assets/assets/cards/ai_f_surprise_girl.e313a81f57150eb47acd03b2fd09af7b.png",
  "/emotion-island/assets/assets/cards/ai_f_worried_boy.ed1e4addd2b5279e17b08aa6f5620766.png",
  "/emotion-island/assets/assets/cards/ai_f_worried_girl.a99bacb98657160e1e309b85a1e2ccf8.png",
  "/emotion-island/assets/assets/cards/ai_fh_angry_boy.637921fdc07943b59c8d21513d0d01ce.png",
  "/emotion-island/assets/assets/cards/ai_fh_angry_girl.fdd61d6535512d34c60195bd9a3447c6.png",
  "/emotion-island/assets/assets/cards/ai_fh_bored_boy.0969fd52608d0cb051e062d7da4510a4.png",
  "/emotion-island/assets/assets/cards/ai_fh_bored_girl.5fdfdf28cc3e4032523d3558494af390.png",
  "/emotion-island/assets/assets/cards/ai_fh_calm_boy.2b95e0dfb6d263ce3c373d3e13128caf.png",
  "/emotion-island/assets/assets/cards/ai_fh_calm_girl.3a985e21fde0acb20914a709437d67ac.png",
  "/emotion-island/assets/assets/cards/ai_fh_disgust_boy.68e0d7a1c1d6b1a6cd717b9502bc56df.png",
  "/emotion-island/assets/assets/cards/ai_fh_disgust_girl.483e9fe0b8877094e645e7ad818eda7e.png",
  "/emotion-island/assets/assets/cards/ai_fh_excited_boy.155eab2bb57ae295e64ab6e9e4298f4c.png",
  "/emotion-island/assets/assets/cards/ai_fh_excited_girl.ee3f88eaf93bbd4f196766cbcee379a5.png",
  "/emotion-island/assets/assets/cards/ai_fh_fear_boy.32f2323e9c70880c467bd67a2d0aec8d.png",
  "/emotion-island/assets/assets/cards/ai_fh_fear_girl.c1ac0df0f34fc55e01310591213e0923.png",
  "/emotion-island/assets/assets/cards/ai_fh_happy_boy.fed8d33cb09aa76a021cc082e06c7b70.png",
  "/emotion-island/assets/assets/cards/ai_fh_happy_girl.47b854fed14eba2d8c83594c119bee87.png",
  "/emotion-island/assets/assets/cards/ai_fh_sad_boy.ed2228c0d44315428132912228a44fb2.png",
  "/emotion-island/assets/assets/cards/ai_fh_sad_girl.c95253afd3b02e73a1c14fb32ce2eade.png",
  "/emotion-island/assets/assets/cards/ai_fh_shy_boy.08c75e59868067fb719e2e2dc55d6758.png",
  "/emotion-island/assets/assets/cards/ai_fh_shy_girl.237d19c2628945ccf5d079a76fc56c16.png",
  "/emotion-island/assets/assets/cards/ai_fh_surprise_boy.5bfa79116ad94778500aab8be9a99fa8.png",
  "/emotion-island/assets/assets/cards/ai_fh_surprise_girl.d89658f633e527a30ed9a6aad792f1c3.png",
  "/emotion-island/assets/assets/cards/ai_fh_worried_boy.270e9d2b3b9d09b6babb023a5d76b294.png",
  "/emotion-island/assets/assets/cards/ai_fh_worried_girl.00d880125275996c3e7578c2a962fc93.png",
  "/emotion-island/assets/assets/cards/ai_h3_hug.29b3e1b5810fd8fdc09fb0ddb8d87675.png",
  "/emotion-island/assets/assets/cards/ai_h3_play.f2bf2a96c28eac12b0c15ba2b158c167.png",
  "/emotion-island/assets/assets/cards/ai_h3_snack.9a3d0512050d559b92f641036a9008e4.png",
  "/emotion-island/assets/assets/cards/ai_n3_newplace.626a597e678cfb547507f2c1efda8d0b.png",
  "/emotion-island/assets/assets/cards/ai_n3_shot.10b49826550d7b99114c81e8489c958c.png",
  "/emotion-island/assets/assets/cards/ai_n3_stage.ccf9a7f8b6ed4f25dd9d497bd52b6d63.png",
  "/emotion-island/assets/assets/cards/ai_o2_bear.c9f7d40081029506da6d6a78b0a11d67.png",
  "/emotion-island/assets/assets/cards/ai_o2_water.3f5b7789e7a137e9b012ff9001b6ffc9.png",
  "/emotion-island/assets/assets/cards/ai_p3_blocks.29b81706ec86024387df946a504eef35.png",
  "/emotion-island/assets/assets/cards/ai_p3_cut.b04071df69ddb2733a38b951de330c98.png",
  "/emotion-island/assets/assets/cards/ai_p3_toytaken.5860cfdabce99d8e4154fbd38c38af1d.png",
  "/emotion-island/assets/assets/cards/ai_r2_breakfast.66682c2f76a2de0577f6219585cb67a8.png",
  "/emotion-island/assets/assets/cards/ai_r2_dressed.c6e3135a86bf0e0d09860abdd78c3368.png",
  "/emotion-island/assets/assets/cards/ai_r2_hair.e67a6aa892f0198b0fdb6053ab3365c0.png",
  "/emotion-island/assets/assets/cards/ai_r2_lunch.f878d5435c6ea95d51741392d211428b.png",
  "/emotion-island/assets/assets/cards/ai_r2_play.c14c177ced9142926118f443c085ab3c.png",
  "/emotion-island/assets/assets/cards/ai_r2_school.0f9fdbea811364182d82b6bfd0acfdb6.png",
  "/emotion-island/assets/assets/cards/ai_r2_teeth.5b9c5afc87aa49437ba673bd34ba8b59.png",
  "/emotion-island/assets/assets/cards/ai_r2_wake.8e9654200aa13e0981d1066e0ed07b90.png",
  "/emotion-island/assets/assets/cards/ai_s_askadult.546933b0815bd4b0f739dea1ba88e76f.png",
  "/emotion-island/assets/assets/cards/ai_s_bear.d8b605857c1fbb4a255a7ff25f4ca574.png",
  "/emotion-island/assets/assets/cards/ai_s_breathe.fcba7398657b6af34ab4ca90a5c71f87.png",
  "/emotion-island/assets/assets/cards/ai_s_can.16c31376372686ce80f91da8f8c5ba0a.png",
  "/emotion-island/assets/assets/cards/ai_s_count.f7d623be306b60e6a0cb03cf2f6e50d5.png",
  "/emotion-island/assets/assets/cards/ai_s_draw.fe3095bf0aabf79c634c1ab1ea4fb89d.png",
  "/emotion-island/assets/assets/cards/ai_s_eyes.496a87b33fb1a39a5e3392ab1b686586.png",
  "/emotion-island/assets/assets/cards/ai_s_favorite.12eea3e8b307861b94b9f10d82044d51.png",
  "/emotion-island/assets/assets/cards/ai_s_friend.0cce1bfbf365276bc0b0bfdadc08e033.png",
  "/emotion-island/assets/assets/cards/ai_s_funny.c365c4324564e3087ccffe4456e1a36a.png",
  "/emotion-island/assets/assets/cards/ai_s_handchest.d9f0bb394b4dc4861ccc05faeed891e9.png",
  "/emotion-island/assets/assets/cards/ai_s_hug.b3ea40fc7b230cebb7eb2aec1b0b2226.png",
  "/emotion-island/assets/assets/cards/ai_s_hugself.6976e91edaa454d6209b551d222fa043.png",
  "/emotion-island/assets/assets/cards/ai_s_knees.933604bb623b6b4aaf62ceb8ed9bf6e0.png",
  "/emotion-island/assets/assets/cards/ai_s_mindful.bc275041cf8719f161fbf3772a05d030.png",
  "/emotion-island/assets/assets/cards/ai_s_move.8a30c245209184ee21e8c38081081720.png",
  "/emotion-island/assets/assets/cards/ai_s_queue.7a51040cccaafb0be1193ebbaa72fe12.png",
  "/emotion-island/assets/assets/cards/ai_s_read.960c67163174d97483b8e6f4fcbc1728.png",
  "/emotion-island/assets/assets/cards/ai_s_say.651edab3a92d3eb45e334dcb4bf514b4.png",
  "/emotion-island/assets/assets/cards/ai_s_shoulder.77a29168330d689d857aca74ffefb1ba.png",
  "/emotion-island/assets/assets/cards/ai_s_sit.57a5a2236a07906a8b97c406691df27d.png",
  "/emotion-island/assets/assets/cards/ai_s_sleep.7e555831ea5667034c91d1693143a9c4.png",
  "/emotion-island/assets/assets/cards/ai_s_smile.9ea3a56ed03592faf40384a1c0d3e6e3.png",
  "/emotion-island/assets/assets/cards/ai_s_unknown.98333e95d0b36924b7f0ee7b00bdb212.png",
  "/emotion-island/assets/assets/cards/ai_s_walk.8b128aab9eaf03821f330e9b30f92c9f.png",
  "/emotion-island/assets/assets/cards/ai_s_water.3d6dbb10940f6485ba27c677492938c7.png",
  "/emotion-island/assets/assets/cards/ai_w2_cry.e4785382dc29cb0369af8b62fed55b19.png",
  "/emotion-island/assets/assets/cards/ai_w2_friend.eed02d3ba1e24818a80b2b29f29b00b7.png",
  "/emotion-island/assets/assets/cards/ai_w2_friend_boy.b77cfc36bad35d610714dc5a2ba532e7.png",
  "/emotion-island/assets/assets/cards/ai_w2_jump.7ab38c8dc1670f886ef1acad1036644e.png",
  "/emotion-island/assets/assets/cards/ai_w2_laugh.6818cc7664a31618e02c66d1df4ec271.png",
  "/emotion-island/assets/assets/cards/ai_w2_me.aa34838b5434f46371de9cb55450079a.png",
  "/emotion-island/assets/assets/cards/ai_w2_me_girl.1a704e4ff5ab5495e0b3cc4d1c1f9111.png",
  "/emotion-island/assets/assets/cards/ai_w2_mom.e77c93563595aaa58d365997308c5335.png",
  "/emotion-island/assets/assets/cards/ai_w2_rest.63e9a77ca077b0b25631b27dca0f0ea6.png",
  "/emotion-island/assets/assets/cards/ai_w2_shake.6d559f9e4f70b891c32eab59f214d0c1.png",
  "/emotion-island/assets/assets/cards/ai_w2_stomp.958e989c5d2964613222f62d99d878ec.png",
  "/emotion-island/assets/assets/cards/ai_w2_teacher.f9853fc73a996fdef09b90e51ed2ff93.png",
  "/emotion-island/assets/assets/cards/scene_balloon.0d474aa75362159867cae7cd3c34b292.jpg",
  "/emotion-island/assets/assets/cards/scene_beach.cc67ec7d6be51671309c03b2daf1dd9f.jpg",
  "/emotion-island/assets/assets/cards/scene_bear.634b5e229650a26cfc22f291a3426a1e.jpg",
  "/emotion-island/assets/assets/cards/scene_birds.fa36cc83d556034e430afbeb6ba5f4f0.jpg",
  "/emotion-island/assets/assets/cards/scene_bitter.b2a9a56274918b9f3f0c370d96b5ccb5.jpg",
  "/emotion-island/assets/assets/cards/scene_blocks.f6ce0a2f7591e3705326628e88a2e1ae.jpg",
  "/emotion-island/assets/assets/cards/scene_breath.8bff5b0feeaa69fd91ee03f3fef7fcca.jpg",
  "/emotion-island/assets/assets/cards/scene_bug.91912db274cc038104a6293c29f5d243.jpg",
  "/emotion-island/assets/assets/cards/scene_c01.732cb78f00b2304ded0c464ad9b023b1.jpg",
  "/emotion-island/assets/assets/cards/scene_c02.8ccdf821db5210a3f8b2798f5f518158.jpg",
  "/emotion-island/assets/assets/cards/scene_c03.61720de1b7cf0e4b167b8d603bf06032.jpg",
  "/emotion-island/assets/assets/cards/scene_c04.da74b4f603ec73d97aa908b795bb30b8.jpg",
  "/emotion-island/assets/assets/cards/scene_c05.6eb4d8d664ff5c237a5e168be4084e7c.jpg",
  "/emotion-island/assets/assets/cards/scene_c06.67737d87dded4e595cb56f6ead8050ef.jpg",
  "/emotion-island/assets/assets/cards/scene_c07.ccc37ecdb03fdcdfdc5f8e108fe16d43.jpg",
  "/emotion-island/assets/assets/cards/scene_c08.1dec7db995698394d4006210ac105c3c.jpg",
  "/emotion-island/assets/assets/cards/scene_c09.0ad7c4b038e1e1c63fa73f53a4bcbc8f.jpg",
  "/emotion-island/assets/assets/cards/scene_c10.69e21588781fbccd059cd6b303e93f6d.jpg",
  "/emotion-island/assets/assets/cards/scene_c11.a9289be185f7e1826407285d74c386ad.jpg",
  "/emotion-island/assets/assets/cards/scene_c12.d8e5ad0a680427234aa47bb6a9b8a5a0.jpg",
  "/emotion-island/assets/assets/cards/scene_c13.36f4fe7e263f8965c595202dbf040fc6.jpg",
  "/emotion-island/assets/assets/cards/scene_c14.70289430f85b7e427f1cd6e8314f4c55.jpg",
  "/emotion-island/assets/assets/cards/scene_c15.41f2a0a88cec829414c1cda8b3563931.jpg",
  "/emotion-island/assets/assets/cards/scene_c16.f9044d429c37b7c2226255267b52ca47.jpg",
  "/emotion-island/assets/assets/cards/scene_c17.e4b70078b9239e71b3942d611ab5334f.jpg",
  "/emotion-island/assets/assets/cards/scene_c18.7369dd233b7b01d2271af1ead498165b.jpg",
  "/emotion-island/assets/assets/cards/scene_c19.c0e8eb629e480387c0fa9a5ca28da88a.jpg",
  "/emotion-island/assets/assets/cards/scene_c20.049250e248880ab634998f45bad79efc.jpg",
  "/emotion-island/assets/assets/cards/scene_c21.32b3dea0da2e3ed512266dd72ffad724.jpg",
  "/emotion-island/assets/assets/cards/scene_drawing.cf624ed848d08b63251dd38193440640.jpg",
  "/emotion-island/assets/assets/cards/scene_grab.fac44f2e68818a0fac65c33bd029f499.jpg",
  "/emotion-island/assets/assets/cards/scene_grandparents.6b9f551c6c6f0f3cbbeff8f73ad3bb1d.jpg",
  "/emotion-island/assets/assets/cards/scene_icecream.2c21f5aac5344ded9c559e32dcf336eb.jpg",
  "/emotion-island/assets/assets/cards/scene_milk.67b7428409bf0c39d23dd87c5e5e9823.jpg",
  "/emotion-island/assets/assets/cards/scene_pajamas.20489abb6d4ba734a223a8d254304f6a.jpg",
  "/emotion-island/assets/assets/cards/scene_park.e906900c9b069d5e51141e6a3ef37fa6.jpg",
  "/emotion-island/assets/assets/cards/scene_party.9dcb2d6447ee18e6d5c98bb73d9eca08.jpg",
  "/emotion-island/assets/assets/cards/scene_pickup.4c5da3c978d8504d2ffc9800ce4ca092.jpg",
  "/emotion-island/assets/assets/cards/scene_sticker.fb2b8d2be9f968ac18dcfaab77bc4adf.jpg",
  "/emotion-island/assets/assets/cards/scene_sticky.0ba907d39eeba8cbf3a0ba158862e32d.jpg",
  "/emotion-island/assets/assets/cards/sit_ball.00f234cc77257cab4ebae04277756351.png",
  "/emotion-island/assets/assets/cards/sit_blame.1cbebfdc9213eedc4136209da169b74c.png",
  "/emotion-island/assets/assets/cards/sit_blocks.362ff63edac235b3134d2e0654df0baa.png",
  "/emotion-island/assets/assets/cards/sit_draw.5214efaab7a5181b9d947b0e799d76fa.png",
  "/emotion-island/assets/assets/cards/sit_game.d628c05dfc52664c07618e612e0efea2.png",
  "/emotion-island/assets/assets/cards/sit_night.b3c8f3f15553574411f8695efd00f2a5.png",
  "/emotion-island/assets/assets/cards/sit_prank.6610eedab207e24b6f9f90306b762b93.png",
  "/emotion-island/assets/assets/cards/sit_rush.7b4adaa747ef1e88550b25044ddf7e27.png",
  "/emotion-island/assets/assets/cards/sit_school.111209e4ac0ca4053b9f9d0b40359232.png",
  "/emotion-island/assets/assets/cards/sit_sticker.cced15754a0b71e613cd1e9e34ad2a4d.png",
  "/emotion-island/assets/assets/cards/sit_teacher.7eb13240e15c3f5d80829fba5aa8cdbe.png",
  "/emotion-island/assets/assets/draw/face_boy.7095e62c0e7a0edc6ed3eabc61036d49.png",
  "/emotion-island/assets/assets/draw/face_girl.aa46a0d7f36b16945644c7b06fa8edfe.png",
  "/emotion-island/assets/assets/draw/heart.ec70e9d1689c930795fc7cd6b8744107.png",
  "/emotion-island/assets/assets/island/boat.da395b2ef39c3d65cc9bea174fabb3eb.png",
  "/emotion-island/assets/assets/island/gull.2912fab15f08f62a9baea1930e7601b1.png",
  "/emotion-island/assets/assets/island/island_express.a220b1b9b9f342a2e21e40316505fdb0.png",
  "/emotion-island/assets/assets/island/island_recognize.90879cd407ccafbbcbe80427822c3170.png",
  "/emotion-island/assets/assets/island/island_regulate.f632e19beda6d8fe442cbfa2e0c84bca.png",
  "/emotion-island/assets/assets/sfx/mixkit_cry.d90d02153303eb09c8750db1693cd1bd.mp3",
  "/emotion-island/assets/assets/sfx/mixkit_giggle.2389f45d2d4c4aa980d8ab4b426ce589.mp3",
  "/emotion-island/assets/assets/sfx/mixkit_laugh.f36bccde93dca7a41c1ac27517be4ff1.mp3",
  "/emotion-island/assets/assets/sfx/mixkit_play.318d3873c7dde52dee64420596ae12a3.mp3",
  "/emotion-island/assets/assets/sfx/mixkit_talk.7d58e3971f6cdcb1125b17b0b0f0665d.mp3",
  "/emotion-island/favicon.ico",
  "/emotion-island/icons/apple-touch-icon.png",
  "/emotion-island/icons/icon-192.png",
  "/emotion-island/icons/icon-512.png",
  "/emotion-island/icons/maskable-512.png",
  "/emotion-island/manifest.webmanifest",
  "/emotion-island/name-test.html",
  "/emotion-island/pwa.js",
  "/emotion-island/sound-test.html",
  "/emotion-island/tutorial/app-tutorial-poster.jpg",
  "/emotion-island/voice-compare.html"
];
// App 所在路徑：Vercel 為 /，個人網站為 /emotion-island/
const BASE = new URL(self.registration.scope).pathname;

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(PRECACHE).then(cache =>
      Promise.all(PRECACHE_URLS.map(u => cache.add(new Request(u, { cache: 'reload' })).catch(() => null)))
    )
  );
  // 新版一裝好就立刻接手（不再等老師按「立即更新」）。
  // 什麼時候重新整理畫面，由 pwa.js 決定：剛開啟 App 時馬上換；使用到一半時等到離開畫面或回到畫面再換，避免孩子操作被打斷。
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('ei-precache-') && k !== PRECACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', event => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // QR code 掃描元件從 jsDelivr 載入；用過一次就存起來，離線也能掃描
  if (url.hostname === 'cdn.jsdelivr.net') {
    event.respondWith(caches.match(req).then(c => c || fetch(req).then(res => {
      if (res.ok || res.type === 'opaque') { const copy = res.clone(); caches.open(RUNTIME).then(x => x.put(req, copy)); }
      return res;
    })));
    return;
  }
  if (url.origin !== self.location.origin) return;           // Supabase、Google 表單等外部服務一律直接連線
  if (url.pathname.startsWith(BASE + 'api/')) return;         // 雲端語音等 API 不快取
  if (url.pathname === BASE + 'sw.js') return;
  if (url.pathname.endsWith('.mp4')) return;                   // 影片用瀏覽器原生的分段下載（Range），不經快取

  // 開啟 App（頁面導覽）：先連網路，連不上就用存在裝置上的版本
  if (req.mode === 'navigate') {
    // cache: 'no-cache'：每次開啟都向伺服器確認有沒有新版首頁，不使用瀏覽器暫存（GitHub Pages 預設會暫存 10 分鐘，舊首頁會把舊程式帶進來）
    event.respondWith(
      fetch(req.url, { cache: 'no-cache', credentials: 'same-origin' }).then(res => {
        const copy = res.clone();
        caches.open(RUNTIME).then(c => c.put(BASE, copy));
        return res;
      }).catch(() => caches.match(BASE, { ignoreSearch: true }).then(r => r || caches.match(BASE + 'index.html')))
    );
    return;
  }

  // 程式、圖片、字型（檔名含版本雜湊）：先用裝置上的，沒有再下載並存起來
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then(cached => cached || fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(RUNTIME).then(c => c.put(req, copy)); }
      return res;
    }))
  );
});
