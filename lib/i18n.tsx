'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'

type Lang = 'en' | 'ja' | 'ru'

const LANG_KEY = 'ht_lang'

const TRANSLATIONS = {
  en: {
    'nav.home': 'Home',
    'nav.games': 'Games',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'nav.menu': 'Menu',

    'hero.kicker': 'Game studio in Japan',
    'hero.title1': 'Mobile games',
    'hero.title2': 'from a small studio in Japan',
    'hero.desc': 'Puzzle, arcade and idle games for iOS and Android. HouneTeam designs, builds and publishes every title itself.',
    'hero.btn.games': 'See our games',
    'hero.btn.partner': 'Work with us',
    'hero.stat1.label': 'Games on the stores',
    'hero.stat2.label': 'Based in Japan',
    'hero.stat3.label': 'Platforms',
    'hero.shelf.label': 'Out now on Google Play and the App Store',
    'hero.pill': 'Mobile games · Japan',

    'genre.idle': 'Idle',
    'genre.arcade': 'Arcade',
    'genre.puzzle': 'Puzzle',
    'genre.merge': 'Merge puzzle',
    'genre.sort': 'Sorting puzzle',

    'games.kicker': 'Our games',
    'games.title': "What we've released",
    'games.desc': 'Puzzle, arcade and idle titles. Every game is free to play.',
    'games.all': 'All games',

    'game.lumo.desc': 'An idle park that keeps running when you close the app. Trees produce resources on timers, boxes fill and move to the warehouse automatically, and upgrades extend capacity, unlock new zones and increase output.',
    'game.lumo.f1': 'Offline income: resources keep accumulating while the app is closed',
    'game.lumo.f2': 'Speed and Rare boosts',
    'game.lumo.f3': 'Multiple zones, each with its own production chain',
    'game.lumo.f4': 'Optional cloud save',

    'game.snow.desc': 'An arcade snowboard runner with the bright look of early-2000s arcade games. Ride down the mountain, land tricks off jumps and push every run a little further.',
    'game.snow.f1': 'Tricks and flips that boost speed and score',
    'game.snow.f2': 'Unlock Lumo characters, boards and gear',
    'game.snow.f3': 'One-hand controls, no account required',
    'game.snow.f4': 'Y2K visual style shared with Lumo Idle Park',

    'game.jellyjam.desc': 'A merge puzzle with soft pieces. Drop two blobs with the same number together and they fuse into the next one, while real soft-body physics makes the pile squish, roll and set off chains.',
    'game.jellyjam.f1': '500 hand-made levels across 20 worlds',
    'game.jellyjam.f2': 'Every level has its own goal and move limit',
    'game.jellyjam.f3': 'Real soft-body physics',
    'game.jellyjam.f4': 'One thumb, no timers, no lives',

    'game.sortery.desc': 'A relaxing sorting puzzle. Drag items from a colorful pile onto the category they belong to, fill the slots and watch the set merge.',
    'game.sortery.f1': 'Hundreds of items across dozens of categories',
    'game.sortery.f2': '30+ levels, with more on the way',
    'game.sortery.f3': 'Undo, Hint and Magnet boosters',
    'game.sortery.f4': 'One-hand controls',

    'game.arrownights.desc': 'A neon arrow puzzle set on a retro Miami night. Slide arrows off the grid in the right order to clear the board, with no timer pushing you.',
    'game.arrownights.f1': '1000+ levels',
    'game.arrownights.f2': 'Unblock and pin-pull ideas in one puzzle',
    'game.arrownights.f3': 'No timers, play at your own pace',
    'game.arrownights.f4': 'Short levels for a quick break',

    'game.btn.play': 'Get it on Google Play',
    'game.btn.appstore': 'Download on the App Store',
    'game.credits': 'Credits',
    'game.features': 'Features',

    'about.kicker': 'About us',
    'about.title': 'A small studio that ships its own games',
    'about.desc': 'HouneTeam is a game studio in Japan. We make mobile games in different genres and take each one from prototype to the store ourselves.',
    'about.v1.title': 'Different genres',
    'about.v1.desc': 'A soft-body physics puzzle, a sorting game, an arrow puzzle, an arcade runner and an idle park. Each game gets its own look and feel.',
    'about.v2.title': 'Made for short breaks',
    'about.v2.desc': 'One-hand controls, quick levels and no account needed to start playing.',
    'about.v3.title': 'Published under our own name',
    'about.v3.desc': 'Our games are released by HouneTeam on Google Play and the App Store.',
    'about.btn': 'More about us',

    'contact.kicker': 'Work with us',
    'contact.title': 'Publishers and partners',
    'contact.desc': 'We are open to publishing deals, co-development and advertising partnerships. Write to us by email or find us on LinkedIn.',
    'contact.btn.touch': 'Send an email',
    'contact.btn.linkedin': 'LinkedIn',

    'footer.tagline': 'Mobile game studio based in Japan. Puzzle, arcade and idle games for iOS and Android.',
    'footer.copyright': 'All rights reserved.',
    'footer.col.studio': 'Studio',
    'footer.col.legal': 'Legal',
    'footer.col.follow': 'Follow',
    'footer.col.language': 'Language',
    'footer.link.home': 'Home',
    'footer.link.games': 'Games',
    'footer.link.about': 'About',
    'footer.link.company': 'Company profile',
    'footer.link.privacy': 'Privacy Policy',
    'footer.link.terms': 'Terms of Service',

    'gamespage.kicker': 'Our games',
    'gamespage.title': 'Games',
    'gamespage.desc': 'Five games on Google Play, two of them also on the App Store.',
    'gamespage.more.title': 'All our games on Google Play',
    'gamespage.more.desc': 'Every HouneTeam title on one developer page.',
    'gamespage.more.btn': 'Open developer page',

    'aboutpage.kicker': 'About us',
    'aboutpage.title': 'HouneTeam',
    'aboutpage.desc': 'A small mobile game studio in Japan',
    'aboutpage.story.title': 'Our story',
    'aboutpage.story.p1': 'HouneTeam is a small independent game studio based in Japan. We make casual mobile games and publish them under our own name on Google Play and the App Store.',
    'aboutpage.story.p2': 'Our first title, Lumo Idle Park, is an idle park builder on iOS and Android. Lumo Snow Rush, an arcade snowboard runner, followed on both platforms. Since then we have released three puzzle games on Android: Jellyjam, Sortery and Arrow Nights.',
    'aboutpage.story.p3': 'We handle the whole pipeline ourselves, from concept and development to store listings, analytics and post-launch updates. Every release is tested on real devices before it ships.',
    'aboutpage.values.title': 'How we work',
    'aboutpage.do.title': 'What we do',
    'aboutpage.do1.title': 'Game development',
    'aboutpage.do1.desc': 'Casual mobile games built in Unity: puzzles, arcade and idle. From concept to release.',
    'aboutpage.do2.title': 'Publishing',
    'aboutpage.do2.desc': 'Store pages, analytics, monetization and post-launch updates, handled in-house.',
    'aboutpage.do3.title': 'Partnerships',
    'aboutpage.do3.desc': 'Open to publishers, investors, advertising partners and other developers.',
    'aboutpage.cta.kicker': 'Work with us',
    'aboutpage.cta.title': 'Want to work with us?',
    'aboutpage.cta.desc': 'Publisher, investor or developer, write to us by email.',
    'aboutpage.cta.btn1': 'Get in touch',
    'aboutpage.cta.btn2': 'See our games',

    'company.title': 'Company profile',
    'company.name': 'Trade name',
    'company.form': 'Legal form',
    'company.form.value': 'Sole proprietorship (個人事業主)',
    'company.rep': 'Representative',
    'company.rep.value': 'Daniil Tulin (トゥーリン ダニール)',
    'company.address': 'Location',
    'company.founded': 'Founded',
    'company.business': 'Business',
    'company.business.value': 'Development and publishing of mobile games',
    'company.games': 'Published titles',
    'company.contact': 'Contact',
    'company.web': 'Website',
    'company.japan': 'Japan',
    'company.location': 'Hyogo, Japan',

    'legal.effective': 'Effective date',
    'legal.contact': 'Contact',
    'legal.jurisdiction': 'Jurisdiction',
    'legal.japan': 'Japan',
    'privacy.kicker': 'Legal',
    'privacy.title': 'Privacy Policy',
    'privacy.desc': 'This Privacy Policy applies to all games and services published by HouneTeam.',
    'terms.kicker': 'Legal',
    'terms.title': 'Terms of Service',
    'terms.desc': 'These Terms of Service apply to all games and services published by HouneTeam.',

    'notfound.title': 'Page not found',
    'notfound.desc': "The page you're looking for doesn't exist or has been moved.",
    'notfound.btn1': 'Back to home',
    'notfound.btn2': 'See our games',
  },
  ja: {
    'nav.home': 'ホーム',
    'nav.games': 'ゲーム',
    'nav.about': '私たちについて',
    'nav.contact': 'お問い合わせ',
    'nav.menu': 'メニュー',

    'hero.kicker': '日本のゲームスタジオ',
    'hero.title1': '日本の小さなスタジオが',
    'hero.title2': 'つくるモバイルゲーム',
    'hero.desc': 'iOS・Android向けのパズル、アーケード、放置系ゲームを開発しています。企画・開発から配信まで、すべて自社で行っています。',
    'hero.btn.games': 'ゲームを見る',
    'hero.btn.partner': 'お問い合わせ',
    'hero.stat1.label': '配信中のタイトル',
    'hero.stat2.label': '日本拠点',
    'hero.stat3.label': '対応プラットフォーム',
    'hero.shelf.label': 'Google Play・App Storeで配信中',
    'hero.pill': 'モバイルゲーム · 日本',

    'genre.idle': '放置系',
    'genre.arcade': 'アーケード',
    'genre.puzzle': 'パズル',
    'genre.merge': 'マージパズル',
    'genre.sort': '仕分けパズル',

    'games.kicker': 'ゲーム',
    'games.title': '配信中のゲーム',
    'games.desc': 'パズル、アーケード、放置系。すべて基本無料でプレイできます。',
    'games.all': 'すべてのゲーム',

    'game.lumo.desc': 'アプリを閉じても動き続ける放置系パーク。木はタイマーで資源を生み出し、箱は自動で倉庫へ運ばれます。アップグレードで容量を増やし、新しいエリアを開放し、生産量を上げていきます。',
    'game.lumo.f1': 'オフライン収入：アプリを閉じている間も資源がたまる',
    'game.lumo.f2': 'スピードブーストとレアブースト',
    'game.lumo.f3': '複数のエリア、それぞれに独自の生産チェーン',
    'game.lumo.f4': 'クラウドセーブ（任意）',

    'game.snow.desc': '2000年代初頭のアーケードゲームのような鮮やかなビジュアルのスノーボードランナー。雪山を滑り降り、ジャンプでトリックを決めて、記録を伸ばしていきます。',
    'game.snow.f1': 'トリックとフリップでスピードとスコアがアップ',
    'game.snow.f2': 'Lumoのキャラクター、ボード、ギアをアンロック',
    'game.snow.f3': '片手で操作、アカウント登録不要',
    'game.snow.f4': 'Lumo Idle Parkと共通のY2Kビジュアル',

    'game.jellyjam.desc': 'やわらかいピースのマージパズル。同じ数字のブロブを合わせると、次の数字に合体します。本格的なソフトボディ物理で、ブロブがつぶれ、転がり、連鎖を起こします。',
    'game.jellyjam.f1': '20ワールド・500の手作りステージ',
    'game.jellyjam.f2': 'ステージごとに異なる目標と手数制限',
    'game.jellyjam.f3': '本格的なソフトボディ物理',
    'game.jellyjam.f4': '片手操作、タイマーなし、ライフなし',

    'game.sortery.desc': 'のんびり遊べる仕分けパズル。カラフルな山からアイテムをドラッグして正しいカテゴリーへ。スロットが埋まると、まとめて合体します。',
    'game.sortery.f1': '数十のカテゴリーに数百種類のアイテム',
    'game.sortery.f2': '30以上のステージ、今後も追加予定',
    'game.sortery.f3': '元に戻す・ヒント・マグネットのブースター',
    'game.sortery.f4': '片手で操作',

    'game.arrownights.desc': 'レトロなマイアミの夜を舞台にしたネオン矢印パズル。正しい順番で矢印をグリッドの外へ滑らせて、盤面をクリアします。タイマーはありません。',
    'game.arrownights.f1': '1000以上のステージ',
    'game.arrownights.f2': 'ブロック解除とピン抜きの要素をひとつに',
    'game.arrownights.f3': 'タイマーなし、自分のペースで',
    'game.arrownights.f4': 'すきま時間に遊べる短いステージ',

    'game.btn.play': 'Google Playで入手',
    'game.btn.appstore': 'App Storeでダウンロード',
    'game.credits': 'クレジット',
    'game.features': '特徴',

    'about.kicker': '私たちについて',
    'about.title': '自分たちのゲームを、自分たちで届けるスタジオ',
    'about.desc': 'HouneTeamは日本のゲームスタジオです。さまざまなジャンルのモバイルゲームを、試作からストア配信まで自社で手がけています。',
    'about.v1.title': 'ジャンルにとらわれない',
    'about.v1.desc': 'ソフトボディ物理パズル、仕分けパズル、矢印パズル、アーケードランナー、放置系パーク。ゲームごとに独自の見た目と遊び心地をつくっています。',
    'about.v2.title': 'すきま時間に遊べる',
    'about.v2.desc': '片手で操作でき、ステージは短く、アカウント登録なしですぐに始められます。',
    'about.v3.title': '自社名義で配信',
    'about.v3.desc': 'すべてのゲームはHouneTeamの名義でGoogle PlayとApp Storeから配信しています。',
    'about.btn': '詳しく見る',

    'contact.kicker': 'お問い合わせ',
    'contact.title': 'パブリッシャー・パートナーの方へ',
    'contact.desc': 'パブリッシング、共同開発、広告パートナーシップのご相談を受け付けています。メールまたはLinkedInからご連絡ください。',
    'contact.btn.touch': 'メールを送る',
    'contact.btn.linkedin': 'LinkedIn',

    'footer.tagline': '日本を拠点とするモバイルゲームスタジオ。iOS・Android向けのパズル、アーケード、放置系ゲーム。',
    'footer.copyright': '無断転載を禁じます。',
    'footer.col.studio': 'スタジオ',
    'footer.col.legal': '法的情報',
    'footer.col.follow': 'フォロー',
    'footer.col.language': '言語',
    'footer.link.home': 'ホーム',
    'footer.link.games': 'ゲーム',
    'footer.link.about': '私たちについて',
    'footer.link.company': '会社概要',
    'footer.link.privacy': 'プライバシーポリシー',
    'footer.link.terms': '利用規約',

    'gamespage.kicker': 'ゲーム',
    'gamespage.title': 'ゲーム一覧',
    'gamespage.desc': 'Google Playで5タイトルを配信中。うち2タイトルはApp Storeでも配信しています。',
    'gamespage.more.title': 'Google Playのデベロッパーページ',
    'gamespage.more.desc': 'HouneTeamのすべてのタイトルをご覧いただけます。',
    'gamespage.more.btn': 'デベロッパーページを開く',

    'aboutpage.kicker': '私たちについて',
    'aboutpage.title': 'HouneTeam',
    'aboutpage.desc': '日本の小さなモバイルゲームスタジオ',
    'aboutpage.story.title': 'これまでの歩み',
    'aboutpage.story.p1': 'HouneTeamは日本を拠点とする小さな独立系ゲームスタジオです。カジュアルなモバイルゲームを開発し、自社の名義でGoogle PlayとApp Storeから配信しています。',
    'aboutpage.story.p2': '最初のタイトルは、iOSとAndroid向けの放置系パークビルダー「Lumo Idle Park」。続いて、アーケードスノーボードランナー「Lumo Snow Rush」を両プラットフォームで配信しました。その後、Android向けにパズルゲーム「Jellyjam」「Sortery」「Arrow Nights」をリリースしています。',
    'aboutpage.story.p3': '企画・開発からストア掲載、アナリティクス、リリース後のアップデートまで、一貫して自社で行っています。すべてのリリースは実機でテストしてから配信しています。',
    'aboutpage.values.title': '大切にしていること',
    'aboutpage.do.title': '事業内容',
    'aboutpage.do1.title': 'ゲーム開発',
    'aboutpage.do1.desc': 'Unityで開発するカジュアルモバイルゲーム。パズル、アーケード、放置系。企画からリリースまで。',
    'aboutpage.do2.title': 'パブリッシング',
    'aboutpage.do2.desc': 'ストア掲載、アナリティクス、マネタイズ、リリース後のアップデートを自社で運用しています。',
    'aboutpage.do3.title': 'パートナーシップ',
    'aboutpage.do3.desc': 'パブリッシャー、投資家、広告パートナー、開発者の方からのご連絡をお待ちしています。',
    'aboutpage.cta.kicker': 'お問い合わせ',
    'aboutpage.cta.title': '一緒にお仕事しませんか',
    'aboutpage.cta.desc': 'パブリッシャー、投資家、開発者の方は、お気軽にメールでご連絡ください。',
    'aboutpage.cta.btn1': 'お問い合わせ',
    'aboutpage.cta.btn2': 'ゲームを見る',

    'company.title': '会社概要',
    'company.name': '屋号',
    'company.form': '事業形態',
    'company.form.value': '個人事業主',
    'company.rep': '代表者',
    'company.rep.value': 'トゥーリン ダニール',
    'company.address': '所在地',
    'company.founded': '設立',
    'company.business': '事業内容',
    'company.business.value': 'モバイルゲームの開発・配信',
    'company.games': '配信タイトル',
    'company.contact': 'お問い合わせ',
    'company.web': 'ウェブサイト',
    'company.japan': '日本',
    'company.location': '兵庫県',

    'legal.effective': '施行日',
    'legal.contact': 'お問い合わせ',
    'legal.jurisdiction': '準拠法',
    'legal.japan': '日本法',
    'privacy.kicker': '法的情報',
    'privacy.title': 'プライバシーポリシー',
    'privacy.desc': 'HouneTeamが配信するすべてのゲームとサービスに適用されます。本文は英語のみです。',
    'terms.kicker': '法的情報',
    'terms.title': '利用規約',
    'terms.desc': 'HouneTeamが配信するすべてのゲームとサービスに適用されます。本文は英語のみです。',

    'notfound.title': 'ページが見つかりません',
    'notfound.desc': 'お探しのページは存在しないか、移動した可能性があります。',
    'notfound.btn1': 'ホームへ戻る',
    'notfound.btn2': 'ゲームを見る',
  },
  ru: {
    'nav.home': 'Главная',
    'nav.games': 'Игры',
    'nav.about': 'О нас',
    'nav.contact': 'Связаться',
    'nav.menu': 'Меню',

    'hero.kicker': 'Игровая студия в Японии',
    'hero.title1': 'Мобильные игры',
    'hero.title2': 'от небольшой студии из Японии',
    'hero.desc': 'Головоломки, аркада и idle-игры для iOS и Android. HouneTeam сама придумывает, разрабатывает и выпускает каждую игру.',
    'hero.btn.games': 'Наши игры',
    'hero.btn.partner': 'Работать с нами',
    'hero.stat1.label': 'Игр в сторах',
    'hero.stat2.label': 'Студия в Японии',
    'hero.stat3.label': 'Платформы',
    'hero.shelf.label': 'Уже в Google Play и App Store',
    'hero.pill': 'Мобильные игры · Япония',

    'genre.idle': 'Idle',
    'genre.arcade': 'Аркада',
    'genre.puzzle': 'Головоломка',
    'genre.merge': 'Merge-головоломка',
    'genre.sort': 'Сортировка',

    'games.kicker': 'Наши игры',
    'games.title': 'Что мы выпустили',
    'games.desc': 'Головоломки, аркада и idle. Все игры бесплатные.',
    'games.all': 'Все игры',

    'game.lumo.desc': 'Idle-парк, который работает, даже когда приложение закрыто. Деревья производят ресурсы по таймерам, ящики заполняются и сами едут на склад, а апгрейды расширяют ёмкость, открывают новые зоны и увеличивают выработку.',
    'game.lumo.f1': 'Офлайн-доход: ресурсы копятся, пока приложение закрыто',
    'game.lumo.f2': 'Бусты скорости и редкости',
    'game.lumo.f3': 'Несколько зон, у каждой своя производственная цепочка',
    'game.lumo.f4': 'Облачное сохранение по желанию',

    'game.snow.desc': 'Аркадный сноуборд-раннер в ярком стиле аркад начала 2000-х. Спускайся с горы, делай трюки на трамплинах и проезжай каждый заезд чуть дальше.',
    'game.snow.f1': 'Трюки и сальто ускоряют и приносят очки',
    'game.snow.f2': 'Персонажи Lumo, доски и экипировка',
    'game.snow.f3': 'Управление одной рукой, без регистрации',
    'game.snow.f4': 'Y2K-стиль, общий с Lumo Idle Park',

    'game.jellyjam.desc': 'Merge-головоломка с мягкими фигурами. Соедини два шарика с одинаковым числом, и они сольются в следующий. Физика мягких тел: шарики сминаются, катятся и запускают цепочки.',
    'game.jellyjam.f1': '500 уровней ручной работы в 20 мирах',
    'game.jellyjam.f2': 'У каждого уровня своя цель и лимит ходов',
    'game.jellyjam.f3': 'Настоящая физика мягких тел',
    'game.jellyjam.f4': 'Один палец, без таймеров и жизней',

    'game.sortery.desc': 'Спокойная головоломка на сортировку. Перетаскивай предметы из пёстрой кучи в нужную категорию, заполняй ячейки и смотри, как набор сливается.',
    'game.sortery.f1': 'Сотни предметов в десятках категорий',
    'game.sortery.f2': '30+ уровней, новые на подходе',
    'game.sortery.f3': 'Бустеры: отмена хода, подсказка, магнит',
    'game.sortery.f4': 'Управление одной рукой',

    'game.arrownights.desc': 'Неоновая головоломка со стрелками в стиле ретро-Майами. Убирай стрелки с поля в правильном порядке, чтобы очистить доску. Таймера нет.',
    'game.arrownights.f1': '1000+ уровней',
    'game.arrownights.f2': 'Механики unblock и pin-pull в одной игре',
    'game.arrownights.f3': 'Без таймеров, в своём темпе',
    'game.arrownights.f4': 'Короткие уровни на пару минут',

    'game.btn.play': 'Скачать в Google Play',
    'game.btn.appstore': 'Скачать в App Store',
    'game.credits': 'Авторы',
    'game.features': 'Особенности',

    'about.kicker': 'О нас',
    'about.title': 'Небольшая студия, которая сама выпускает свои игры',
    'about.desc': 'HouneTeam — игровая студия в Японии. Делаем мобильные игры разных жанров и сами доводим каждую от прототипа до стора.',
    'about.v1.title': 'Разные жанры',
    'about.v1.desc': 'Физическая головоломка, сортировка, стрелки, аркадный раннер и idle-парк. У каждой игры свой вид и ощущение.',
    'about.v2.title': 'Для коротких перерывов',
    'about.v2.desc': 'Управление одной рукой, короткие уровни, играть можно сразу, без аккаунта.',
    'about.v3.title': 'Выпускаем под своим именем',
    'about.v3.desc': 'Наши игры выходят в Google Play и App Store от имени HouneTeam.',
    'about.btn': 'Подробнее о нас',

    'contact.kicker': 'Работа с нами',
    'contact.title': 'Паблишерам и партнёрам',
    'contact.desc': 'Открыты к паблишингу, совместной разработке и рекламным партнёрствам. Пишите на почту или в LinkedIn.',
    'contact.btn.touch': 'Написать',
    'contact.btn.linkedin': 'LinkedIn',

    'footer.tagline': 'Студия мобильных игр из Японии. Головоломки, аркада и idle для iOS и Android.',
    'footer.copyright': 'Все права защищены.',
    'footer.col.studio': 'Студия',
    'footer.col.legal': 'Документы',
    'footer.col.follow': 'Мы в сети',
    'footer.col.language': 'Язык',
    'footer.link.home': 'Главная',
    'footer.link.games': 'Игры',
    'footer.link.about': 'О нас',
    'footer.link.company': 'О компании',
    'footer.link.privacy': 'Конфиденциальность',
    'footer.link.terms': 'Условия использования',

    'gamespage.kicker': 'Наши игры',
    'gamespage.title': 'Игры',
    'gamespage.desc': 'Пять игр в Google Play, две из них также в App Store.',
    'gamespage.more.title': 'Все наши игры в Google Play',
    'gamespage.more.desc': 'Все игры HouneTeam на одной странице разработчика.',
    'gamespage.more.btn': 'Открыть страницу разработчика',

    'aboutpage.kicker': 'О нас',
    'aboutpage.title': 'HouneTeam',
    'aboutpage.desc': 'Небольшая студия мобильных игр в Японии',
    'aboutpage.story.title': 'Наша история',
    'aboutpage.story.p1': 'HouneTeam — небольшая независимая игровая студия в Японии. Делаем казуальные мобильные игры и выпускаем их под своим именем в Google Play и App Store.',
    'aboutpage.story.p2': 'Первая игра — Lumo Idle Park, idle-парк на iOS и Android. Следом на обеих платформах вышла Lumo Snow Rush, аркадный сноуборд-раннер. Затем на Android вышли три головоломки: Jellyjam, Sortery и Arrow Nights.',
    'aboutpage.story.p3': 'Весь цикл делаем сами: от концепции и разработки до страницы в сторе, аналитики и обновлений после релиза. Каждый релиз проверяем на реальных устройствах.',
    'aboutpage.values.title': 'Как мы работаем',
    'aboutpage.do.title': 'Чем мы занимаемся',
    'aboutpage.do1.title': 'Разработка игр',
    'aboutpage.do1.desc': 'Казуальные мобильные игры на Unity: головоломки, аркада, idle. От концепции до релиза.',
    'aboutpage.do2.title': 'Издание',
    'aboutpage.do2.desc': 'Страницы в сторах, аналитика, монетизация и обновления после релиза — своими силами.',
    'aboutpage.do3.title': 'Партнёрство',
    'aboutpage.do3.desc': 'Открыты для паблишеров, инвесторов, рекламных партнёров и разработчиков.',
    'aboutpage.cta.kicker': 'Работа с нами',
    'aboutpage.cta.title': 'Работаем вместе?',
    'aboutpage.cta.desc': 'Паблишер, инвестор или разработчик — напишите нам на почту.',
    'aboutpage.cta.btn1': 'Написать',
    'aboutpage.cta.btn2': 'Наши игры',

    'company.title': 'О компании',
    'company.name': 'Торговое название',
    'company.form': 'Форма',
    'company.form.value': 'Индивидуальный предприниматель (個人事業主)',
    'company.rep': 'Владелец',
    'company.rep.value': 'Даниил Тулин (トゥーリン ダニール)',
    'company.address': 'Местонахождение',
    'company.founded': 'Основана',
    'company.business': 'Деятельность',
    'company.business.value': 'Разработка и издание мобильных игр',
    'company.games': 'Игры',
    'company.contact': 'Контакты',
    'company.web': 'Сайт',
    'company.japan': 'Япония',
    'company.location': 'Хёго, Япония',

    'legal.effective': 'Дата вступления в силу',
    'legal.contact': 'Контакт',
    'legal.jurisdiction': 'Применимое право',
    'legal.japan': 'Япония',
    'privacy.kicker': 'Документы',
    'privacy.title': 'Политика конфиденциальности',
    'privacy.desc': 'Применяется ко всем играм и сервисам HouneTeam. Текст только на английском.',
    'terms.kicker': 'Документы',
    'terms.title': 'Условия использования',
    'terms.desc': 'Применяются ко всем играм и сервисам HouneTeam. Текст только на английском.',

    'notfound.title': 'Страница не найдена',
    'notfound.desc': 'Страница, которую вы ищете, не существует или была перемещена.',
    'notfound.btn1': 'На главную',
    'notfound.btn2': 'Наши игры',
  },
} as const

export type TranslationKey = keyof typeof TRANSLATIONS.en

interface I18nContextValue {
  lang: Lang
  setLang: (lang: Lang) => void
  t: (key: TranslationKey) => string
}

const I18nContext = createContext<I18nContextValue | null>(null)

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>('en')

  useEffect(() => {
    const saved = localStorage.getItem(LANG_KEY) as Lang | null
    if (saved && ['en', 'ja', 'ru'].includes(saved)) {
      setLangState(saved)
    }
  }, [])

  // Keep <html lang> in sync so screen readers and CJK font selection follow the chosen language
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  function setLang(newLang: Lang) {
    localStorage.setItem(LANG_KEY, newLang)
    setLangState(newLang)
  }

  function t(key: TranslationKey): string {
    return (TRANSLATIONS[lang] as Record<string, string>)[key]
      ?? (TRANSLATIONS.en as Record<string, string>)[key]
      ?? key
  }

  return (
    <I18nContext.Provider value={{ lang, setLang, t }}>
      {children}
    </I18nContext.Provider>
  )
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used within I18nProvider')
  return ctx
}
