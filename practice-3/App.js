import React from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  SafeAreaView,
  useColorScheme,
} from 'react-native';

// ===== 30 ТУРИСТІК ОРЫН =====
const DATA = [
  {
    id: '1',
    title: 'Бурабай',
    description:
      'Бурабай — Қазақстандағы ең танымал демалыс аймақтарының бірі. Табиғаты өте әдемі, көлдер мен ормандарға бай.',
    image: 'https://mail.kz/upload/media/7f0762a87c66806d35b3e44cb37db890.jpg',
  },
  {
    id: '2',
    title: 'Баянауыл',
    description:
      'Баянауыл ұлттық паркі тауларымен, қарағайлы ормандарымен және мөлдір көлдерімен танымал.',
    image: 'https://qazaqgeography.kz/assets/media/bayanaulskiy-natsionalnyy-park/saken-zhar-pik-smelykh-2.jpg',
  },
  {
    id: '3',
    title: 'Шарын шатқалы',
    description:
      'Шарын шатқалы ерекше жартас пішіндерімен және табиғи көріністерімен туристерді тартады.',
    image: 'https://avatars.mds.yandex.net/i?id=686f1c0f3d7b2b2158a94c844d00440d_l-12569877-images-thumbs&n=13',
  },
  {
    id: '4',
    title: 'Қайыңды көлі',
    description:
      'Қайыңды көлі су астында қалған ағаштарымен ерекше. Бұл жер фотосурет түсіруге өте қолайлы.',
    image: 'https://avatars.mds.yandex.net/i?id=78281ca74e68b435b65c4bdcfddeae2b_l-12845769-images-thumbs&n=13',
  },
  {
    id: '5',
    title: 'Көлсай көлдері',
    description:
      'Көлсай көлдері таулы аймақта орналасқан және таза ауасымен танымал.',
    image: 'https://avatars.mds.yandex.net/get-altay/9837233/2a00000189f91f3d6f852d992023bcd4a11a/orig',
  },
  {
    id: '6',
    title: 'Медеу',
    description:
      'Медеу — биік тауда орналасқан мұз айдыны. Мұнда спорт пен демалысты қатар өткізуге болады.',
    image: 'https://i.ytimg.com/vi/Oi6y4mnmCKo/maxresdefault.jpg',
  },
  {
    id: '7',
    title: 'Шымбұлақ',
    description:
      'Шымбұлақ — Қазақстандағы ең танымал тау шаңғысы курорты.',
    image: 'https://inbusiness.kz/uploads/16/images/GnxZxfSH.jpg',
  },
  {
    id: '8',
    title: 'Түркістан',
    description:
      'Түркістан — тарихи маңызы зор қала. Мұнда Қожа Ахмет Ясауи кесенесі орналасқан.',
    image: 'https://kaz.orda.kz/uploads/posts/2025-03/sizes/1440x810/photo_2025-03-03_10-06-55.jpg',
  },
  {
    id: '9',
    title: 'Алакөл',
    description:
      'Алакөл көлі емдік қасиеттерімен белгілі және жазғы демалысқа қолайлы.',
    image: 'https://img.inform.kz/kazinform-photobank/media/2023-09-28/d81e39b7-b301-42f9-854c-2ac80e5d445a.webp',
  },
  {
    id: '10',
    title: 'Балқаш',
    description:
      'Балқаш көлі бір бөлігі тұщы, екінші бөлігі тұзды болуымен ерекшеленеді.',
    image: 'https://avatars.mds.yandex.net/i?id=e6b9ac4560f92d6321876176e98941f4c274531e-9148863-images-thumbs&n=13',
  },
  {
    id: '11',
    title: 'Бозжыра',
    description:
      'Бозжыра — Маңғыстауда орналасқан ерекше табиғи ескерткіш.',
    image: 'https://avatars.mds.yandex.net/i?id=157c0bc07e7c301161079c319b055adf_l-5221154-images-thumbs&n=13',
  },
  {
    id: '12',
    title: 'Алтын-Емел',
    description:
      'Алтын-Емел ұлттық паркі Поющий барханымен және кең даласымен танымал.',
    image: 'https://morena.kz/foto/allfoto/altyn%20em/ae%20(22).jpg',
  },
  {
    id: '13',
    title: 'Тамғалы тас',
    description:
      'Тамғалы тас — ежелгі жартастағы суреттер сақталған тарихи орын.',
    image: 'https://avatars.mds.yandex.net/i?id=6b5538cffba36f686669b6692db22640_l-4835514-images-thumbs&n=13',
  },
  {
    id: '14',
    title: 'Катон-Қарағай',
    description:
      'Катон-Қарағай — табиғаты таза, таулы және орманды аймақ.',
    image: 'https://inbusiness.kz/uploads/2023-6/cvaO72Cz.jpg',
  },
  {
    id: '15',
    title: 'Жасыбай көлі',
    description:
      'Жасыбай көлі Баянауыл аймағында орналасқан және демалысқа өте қолайлы.',
    image: 'https://wildticketasia.com/uploads/posts/2021-09/1632486024_01.jpg',
  },
  {
    id: '16',
    title: 'Қорғалжын қорығы',
    description:
      'Қорғалжын қорығы сирек кездесетін құстарымен танымал.',
    image: 'https://e-history.kz/storage/tmp/resize/news/1200_0_9630bdfc96986e0987dd6738c771ff08.jpg',
  },
  {
    id: '17',
    title: 'Ақтау',
    description:
      'Ақтау — Каспий теңізінің жағасында орналасқан заманауи қала.',
    image: 'https://inbusiness.kz/uploads/2022-10/qfn726vC.jpg',
  },
  {
    id: '18',
    title: 'Каспий теңізі',
    description:
      'Каспий теңізі жағажай демалысы үшін қолайлы.',
    image: 'https://img2.kapital.kz/8fYsvJMQrAY/el:true/rs:fill:1200:627/dpr:1/f:webp/czM6Ly9rYXBpdGFsLXN0YXRpYy9pbWcvMC80L2IvYS80Lzc2YmZlYmMzZTg2Y2E4YjZhMDE5OTY0YTVjYS5qcGc',
  },
  {
    id: '19',
    title: 'Ұлытау',
    description:
      'Ұлытау — қазақ халқының тарихи мекені.',
    image: 'https://avatars.mds.yandex.net/i?id=ce28294e62546de23e10f804ccbff739-4568535-images-thumbs&n=13',
  },
  {
    id: '20',
    title: 'Сайрам-Өгем',
    description:
      'Сайрам-Өгем ұлттық паркі таулы табиғатымен танымал.',
    image: 'https://cdn.nur.kz/images/1200x675/5fe82f11525c7f45.jpeg?version=1',
  },
  {
    id: '21',
    title: 'Зеренді',
    description:
      'Зеренді — орманды және көлді аймақ, тыныш демалысқа лайық.',
    image: 'https://avatars.mds.yandex.net/i?id=f22802c480c811485d2d77ecab4bc6e4_l-9149912-images-thumbs&n=13',
  },
  {
    id: '22',
    title: 'Қарағанды',
    description:
      'Қарағанды — орталық Қазақстандағы ірі қалалардың бірі.',
    image: 'https://kazpravda.kz/media/uploads/publication2/219/90/219908-image.jpg',
  },
  {
    id: '23',
    title: 'Астана',
    description:
      'Астана — Қазақстанның астанасы, заманауи сәулетімен ерекшеленеді.',
    image: 'https://www.gov.kz/uploads/2020/5/28/5699c79bc40dd4780fcb4fc800ac5071_original.978652.jpeg',
  },
  {
    id: '24',
    title: 'Бәйтерек',
    description:
      'Бәйтерек — Астананың символы.',
    image: 'https://i.ytimg.com/vi/5uuA4soOpXY/maxresdefault.jpg?sqp=-oaymwEmCIAKENAF8quKqQMa8AEB-AH-DoACuAiKAgwIABABGGUgZShLMA8=&rs=AOn4CLCsO29PeeithbjjG5hCyDOZCwQjwQ',
  },
  {
    id: '25',
    title: 'Рахман қайнарлары',
    description:
      'Рахман қайнарлары емдік сулары бар табиғи курорт.',
    image: 'https://avatars.mds.yandex.net/i?id=d12f54e0b55d20a8590a0558042b7412_l-4449300-images-thumbs&n=13',
  },
  {
    id: '26',
    title: 'Шалқар көлі',
    description:
      'Шалқар көлі жазғы демалыс үшін танымал орын.',
    image: 'https://fb.ru/misc/i/gallery/44541/2544252.jpg',
  },
  {
    id: '27',
    title: 'Жаркент мешіті',
    description:
      'Жаркент мешіті — ерекше сәулет үлгісі.',
    image: 'https://ummet.kz/images/joomlart/article/d29e6a01f61459cb5c6ee7e3a2424526.jpg',
  },
  {
    id: '28',
    title: 'Манғыстау',
    description:
      'Маңғыстау аймағы табиғи ландшафттарымен танымал.',
    image: 'https://avatars.mds.yandex.net/i?id=96b9f617ee7e0864e53c136083ff35c2672def4c-4012775-images-thumbs&n=13',
  },
  {
    id: '29',
    title: 'Поющий бархан',
    description:
      'Поющий бархан жел соққанда дыбыс шығаратын ерекше құм төбе.',
    image: 'https://i.ytimg.com/vi/8PXz_xM2B3Y/maxresdefault.jpg',
  },
  {
    id: '30',
    title: 'Қаратау',
    description:
      'Қаратау жоталары табиғаты мен тарихымен ерекшеленеді.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/f/fd/%D0%93%D0%BE%D1%80%D1%8B_%D0%9A%D0%B0%D1%80%D0%B0%D1%82%D0%B0%D1%83_3.png',
  },
];

// ===== КАРТОЧКА =====
function PlaceCard({ item, isDark }) {
  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: isDark ? '#1e1e1e' : '#ffffff',
          shadowColor: isDark ? '#000' : '#aaa',
        },
      ]}
    >
      {item.image ? (
        <Image source={{ uri: item.image }} style={styles.image} />
      ) : (
        <View style={styles.imagePlaceholder}>
          <Text style={{ color: '#999' }}>Фото</Text>
        </View>
      )}

      <Text style={[styles.title, { color: isDark ? '#fff' : '#000' }]}>
        {item.title}
      </Text>

      <Text style={[styles.desc, { color: isDark ? '#ccc' : '#555' }]}>
        {item.description}
      </Text>
    </View>
  );
}

// ===== APP =====
export default function App() {
  const isDark = useColorScheme() === 'dark';

  return (
    <SafeAreaView
      style={[
        styles.container,
        { backgroundColor: isDark ? '#121212' : '#f4f4f4' },
      ]}
    >
      <FlatList
        data={DATA}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <PlaceCard item={item} isDark={isDark} />
        )}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

// ===== СТИЛЬ =====
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 12,
  },
  card: {
    borderRadius: 14,
    padding: 12,
    marginBottom: 16,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4,
  },
  image: {
    width: '100%',
    height: 180,
    borderRadius: 12,
    marginBottom: 10,
  },
  imagePlaceholder: {
    height: 180,
    borderRadius: 12,
    backgroundColor: '#e0e0e0',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 6,
  },
  desc: {
    fontSize: 14,
    lineHeight: 20,
  },
});
