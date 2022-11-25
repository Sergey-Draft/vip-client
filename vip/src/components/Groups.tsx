/* eslint-disable consistent-return */
import React from "react";
import { Table, Tag } from "antd";
import type { ColumnsType } from "antd/es/table";
// import type { FilterValue, SorterResult } from "antd/es/table/interface";
// import React, { useEffect, useState } from "react";

interface DataType {
  id: React.Key;
  start_date: string;
  short_name: string;
  location: string;
  course: string;
  teacher: string[];
  students: {
    id: React.Key;
    name: string;
  }[];
  students_count: string;
  camp: boolean;
  day_of_the_week: string[];
  training_day: string[];
  price_per_week: string;
  weeks: string;
}

export const data: DataType[] = [
  {
    id: "1078813839",
    start_date: "2022-09-18",
    short_name: "Минск-Стем Старт-вск-10.00",
    location: "3",
    course: "8",
    teacher: ["7018", "7030", "7025", "7019", "7021", "7024"],
    students: [
      {
        id: "596848132",
        name: "Жердетская Лидия Вадимовна",
      },
      {
        id: "722102883",
        name: "Бутько Ростислав",
      },
      {
        id: "852726331",
        name: "Мойсеня Максим",
      },
      {
        id: "1119791259",
        name: "Задруцкий Богдан и Задруцкая Елизавета",
      },
      {
        id: "1325868089",
        name: "Кулябина Елизавета Игоревнаа",
      },
      {
        id: "1392907879",
        name: "Русакович Андрей",
      },
      {
        id: "2117649912",
        name: "Горбачик Божена Сергеевна",
      },
    ],
    students_count: "7",
    camp: false,
    day_of_the_week: ["6"],
    training_day: [],
    price_per_week: "59.8",
    weeks: "33",
  },
  {
    id: "1253128127",
    start_date: "2022-10-31",
    short_name: "Минск-Осенний лагерь",
    location: "3",
    course: "9",
    teacher: ["40"],
    students: [
      {
        id: "48523998",
        name: "Белкин Семен",
      },
      {
        id: "215366864",
        name: "Байков Ярослав",
      },
      {
        id: "1541394473",
        name: "Lilia",
      },
      {
        id: "1926669593",
        name: "Синявская Арина",
      },
    ],
    students_count: "4",
    camp: true,
    day_of_the_week: [],
    training_day: [
      "2022-10-31",
      "2022-11-01",
      "2022-11-02",
      "2022-11-03",
      "2022-11-04",
    ],
    price_per_week: "78",
    weeks: "1",
  },
  {
    id: "1281482955",
    start_date: "2022-09-17",
    short_name: "Минск-Стем Кидс2-сб-13.20-16.30",
    location: "3",
    course: "7",
    teacher: ["40", "7039"],
    students: [
      {
        id: "54437566",
        name: "Тимощенко Бажена",
      },
      {
        id: "117810493",
        name: "Гагулин Яромир",
      },
      {
        id: "700997551",
        name: "Лахно Константин Ильич",
      },
      {
        id: "825011252",
        name: "Неверовский Егор",
      },
      {
        id: "966460222",
        name: "Насырецкий  Глеб",
      },
      {
        id: "1322073627",
        name: "Грундманн Марвин",
      },
      {
        id: "1720866893",
        name: "Алексеев Андрей и Георгий Логинов",
      },
      {
        id: "1807504512",
        name: "Букатич Кирилл",
      },
    ],
    students_count: "8",
    camp: false,
    day_of_the_week: ["2", "5"],
    training_day: [],
    price_per_week: "59.80",
    weeks: "33",
  },
  {
    id: "1305097514",
    start_date: "2022-09-21",
    short_name: "Минск-ФизМат 8-ср",
    location: "3",
    course: "57",
    teacher: ["40", "7048", "7018", "7049"],
    students: [
      {
        id: "100936949",
        name: "Терзи Данил",
      },
      {
        id: "1187391605",
        name: "Майхуб Амир",
      },
      {
        id: "1658285143",
        name: "Терзи Данил",
      },
    ],
    students_count: "3",
    camp: false,
    day_of_the_week: ["2"],
    training_day: [],
    price_per_week: "47",
    weeks: "30",
  },
  {
    id: "1330520770",
    start_date: "2022-09-12",
    short_name: "Минск-Анг-А0_пн-ср-18.00-19.30",
    location: "3",
    course: "6700",
    teacher: ["7019", "40"],
    students: [
      {
        id: "506439850",
        name: " Сафронова   Александра",
      },
      {
        id: "1046763229",
        name: "Браим Александра  Евгеньевна",
      },
    ],
    students_count: "2",
    camp: false,
    day_of_the_week: ["0", "2"],
    training_day: [],
    price_per_week: "50",
    weeks: "33",
  },
  {
    id: "1439328267",
    start_date: "2022-09-18",
    short_name: "Минск-Джуниор-вс-10.00",
    location: "3",
    course: "51",
    teacher: ["40"],
    students: [
      {
        id: "2047388811",
        name: "Берестевич Вячеслав",
      },
    ],
    students_count: "1",
    camp: false,
    day_of_the_week: ["6"],
    training_day: [],
    price_per_week: "51",
    weeks: "33",
  },
  {
    id: "1513897658",
    start_date: "2022-09-17",
    short_name: "Минск-Стем Кидс1-сб-10.00-11.30",
    location: "3",
    course: "6",
    teacher: ["40", "7045"],
    students: [
      {
        id: "1181427391",
        name: "Соловьева Алена",
      },
      {
        id: "1208483147",
        name: "Lilia",
      },
    ],
    students_count: "2",
    camp: false,
    day_of_the_week: ["5"],
    training_day: [],
    price_per_week: "29",
    weeks: "33",
  },
  {
    id: "1525807186",
    start_date: "2022-09-13",
    short_name: "Минск-Анг-вт-чт-10.00",
    location: "3",
    course: "6701",
    teacher: ["40", "7019"],
    students: [
      {
        id: "191876839",
        name: "Щербаченя Эвелина",
      },
      {
        id: "368244127",
        name: "Колтович Ярослав",
      },
      {
        id: "593567443",
        name: "Колтович Ярослав",
      },
    ],
    students_count: "3",
    camp: false,
    day_of_the_week: ["1", "2"],
    training_day: [],
    price_per_week: "50",
    weeks: "33",
  },
  {
    id: "1648002526",
    start_date: "2022-09-17",
    short_name: "Минск-Сеньор-сб-13.20",
    location: "3",
    course: "52",
    teacher: ["7013", "40"],
    students: [
      {
        id: "742407990",
        name: "Александр Пустовалов",
      },
      {
        id: "924180008",
        name: "Шидловская Вероника",
      },
      {
        id: "1039314373",
        name: "Жеманов Даниил",
      },
      {
        id: "1112408532",
        name: "Безлепкин Юрий",
      },
      {
        id: "1367347591",
        name: "Рудлевский Артем",
      },
      {
        id: "1482125341",
        name: "Мажуль Александр",
      },
      {
        id: "1639058754",
        name: "Майхуб Амир",
      },
      {
        id: "1685753012",
        name: "Карнаухов Данила Леонидович ",
      },
      {
        id: "2032033853",
        name: "Секушенко Михаил",
      },
      {
        id: "2051201661",
        name: "Орлов Глеб Дмитриевич",
      },
      {
        id: "2076642085",
        name: "Керницкий Евгений   ",
      },
    ],
    students_count: "11",
    camp: false,
    day_of_the_week: ["5"],
    training_day: [],
    price_per_week: "49",
    weeks: "33",
  },
  {
    id: "1664156039",
    start_date: "2022-09-15",
    short_name: "Минск-3Д моделирование-чт-16.40",
    location: "3",
    course: "52",
    teacher: ["40", "7045"],
    students: [
      {
        id: "14861581",
        name: "Александр Пустовалов",
      },
      {
        id: "238526028",
        name: "Новицкий Ринат",
      },
      {
        id: "400062705",
        name: "Андрей Банцаревич Витальевич",
      },
      {
        id: "807686730",
        name: "Парханович Егор",
      },
      {
        id: "975030607",
        name: "Михаил Вольский",
      },
      {
        id: "1085052534",
        name: "Парханович Егор",
      },
      {
        id: "1405875184",
        name: "Атрошко Дарья Евгеньевна",
      },
      {
        id: "2069974255",
        name: "Тихон Алексеев",
      },
    ],
    students_count: "8",
    camp: false,
    day_of_the_week: ["3"],
    training_day: [],
    price_per_week: "49",
    weeks: "33",
  },
  {
    id: "1763119271",
    start_date: "2022-09-17",
    short_name: "Минск-Сеньор-сб-16.50",
    location: "3",
    course: "52",
    teacher: ["21"],
    students: [
      {
        id: "17024011",
        name: "Шевченко Дмитрий",
      },
      {
        id: "308968596",
        name: "Донов Максим Русланович",
      },
      {
        id: "437570951",
        name: "Волович Глеб",
      },
      {
        id: "594927591",
        name: "Фурик Артем",
      },
      {
        id: "612202857",
        name: "Зайковский Антон",
      },
      {
        id: "971343047",
        name: "Ладыжников Даниил",
      },
      {
        id: "1199328235",
        name: "Лобач Николай",
      },
      {
        id: "1234361286",
        name: "Авраменко Остап  Злата",
      },
      {
        id: "1255024915",
        name: "Николаенко Владислав",
      },
      {
        id: "1365400581",
        name: "Чорный-Ерофеев Ростислав",
      },
      {
        id: "1452138004",
        name: "Русак Андрей Евгеньевич",
      },
      {
        id: "1851596732",
        name: "Фурик Артем",
      },
      {
        id: "1914730079",
        name: "Ваганов Алексей",
      },
      {
        id: "1927751084",
        name: "Бондаренок Михаил",
      },
      {
        id: "2061212029",
        name: "Гродников Владислав Витальевич",
      },
    ],
    students_count: "15",
    camp: false,
    day_of_the_week: ["5", "4", "2"],
    training_day: [],
    price_per_week: "49",
    weeks: "33",
  },
  {
    id: "179661612",
    start_date: "2022-09-17",
    short_name: "Минск-Стем Кидс1-сб-11.40-13.10",
    location: "3",
    course: "6",
    teacher: ["40", "7045"],
    students: [
      {
        id: "1731674800",
        name: " Сербин Илья Алексеевич",
      },
      {
        id: "1850081880",
        name: "Илья Лешкевич",
      },
    ],
    students_count: "2",
    camp: false,
    day_of_the_week: ["5"],
    training_day: [],
    price_per_week: "29",
    weeks: "33",
  },
  {
    id: "1933954644",
    start_date: "2022-09-13",
    short_name: "Минск-Анг-вт-чт-17.40",
    location: "3",
    course: "6701",
    teacher: ["40", "7019"],
    students: [
      {
        id: "807743158",
        name: "Миклаш Дмитрий",
      },
      {
        id: "821204463",
        name: "Вершинин Алексей",
      },
      {
        id: "1124946234",
        name: "Золотухин Семен",
      },
      {
        id: "1307080773",
        name: "Швабовская Ульяна",
      },
      {
        id: "1401842484",
        name: "Швабовская Софья",
      },
      {
        id: "1402818303",
        name: "Браим Александра  Евгеньевна",
      },
      {
        id: "1485192173",
        name: "Шуплюк Алиса Артемовна",
      },
      {
        id: "2089865198",
        name: "Туравец Рей",
      },
    ],
    students_count: "8",
    camp: false,
    day_of_the_week: ["1", "3"],
    training_day: [],
    price_per_week: "50",
    weeks: "33",
  },
  {
    id: "1967293131",
    start_date: "2022-09-17",
    short_name: "Минск-Стем Арт-сб-10.00",
    location: "3",
    course: "5",
    teacher: ["40", "7049"],
    students: [
      {
        id: "13612510",
        name: "Луговой Илья Евгеньевич ",
      },
      {
        id: "29500932",
        name: "Пугачева Мария",
      },
      {
        id: "897106729",
        name: "Луговой Илья Евгеньевич ",
      },
      {
        id: "1093323065",
        name: "Жердетская Лидия Вадимовна",
      },
      {
        id: "1124840774",
        name: "Никитчик Ульяна Дмитриевна",
      },
      {
        id: "1283103014",
        name: "Мирончук Елизавета",
      },
      {
        id: "1724167167",
        name: "Фильченко  Владислав",
      },
      {
        id: "1902727426",
        name: "Кожушко Андрей Павлович",
      },
      {
        id: "2049167114",
        name: "Курилин Кирилл",
      },
      {
        id: "2084566446",
        name: "Евгений  Тарасевич",
      },
    ],
    students_count: "10",
    camp: false,
    day_of_the_week: ["5"],
    training_day: [],
    price_per_week: "29",
    weeks: "33",
  },
  {
    id: "2041012657",
    start_date: "2022-09-13",
    short_name: "Минск-Стем кидс1-вт-17.40-20.05",
    location: "3",
    course: "6",
    teacher: ["40", "7045"],
    students: [
      {
        id: "165342642",
        name: "Цуран Андрей",
      },
      {
        id: "194814750",
        name: "Грамович Левон",
      },
      {
        id: "423996287",
        name: "Прочакова Алисия Руслановна",
      },
      {
        id: "438452701",
        name: "Политаев Савелий Кириллович ",
      },
      {
        id: "464137810",
        name: "Бенедиктович Максим",
      },
      {
        id: "497204164",
        name: "Коробец Илья ",
      },
      {
        id: "524490757",
        name: "Ожигина Мария",
      },
      {
        id: "655082774",
        name: "Курач Алексей Вадимович ",
      },
      {
        id: "829110417",
        name: "Корниенко  Артем",
      },
      {
        id: "1194000858",
        name: "Якубович Григорий",
      },
      {
        id: "1889687481",
        name: "Ожигина Мария",
      },
      {
        id: "1992005644",
        name: "Политаев Савелий Кириллович ",
      },
      {
        id: "2037937271",
        name: "Шинкевич Елизавета",
      },
    ],
    students_count: "13",
    camp: false,
    day_of_the_week: ["1"],
    training_day: [],
    price_per_week: "40.15",
    weeks: "33",
  },
  {
    id: "2081810990",
    start_date: "2022-09-12",
    short_name: "Минск-Стем Старт-пн-16.00",
    location: "3",
    course: "8",
    teacher: ["7048", "40", "7011"],
    students: [
      {
        id: "422934624",
        name: "Симанович Даниил",
      },
      {
        id: "903831640",
        name: "Миклаш Дмитрий",
      },
      {
        id: "1011429846",
        name: "Белкин Семен",
      },
      {
        id: "1125458286",
        name: "Зеньчик Алиса",
      },
      {
        id: "1288665640",
        name: "Бушков Максим",
      },
      {
        id: "1806806728",
        name: "Бабицкий Яромир",
      },
    ],
    students_count: "6",
    camp: false,
    day_of_the_week: ["0"],
    training_day: [],
    price_per_week: "47.15",
    weeks: "33",
  },
  {
    id: "2084974413",
    start_date: "2022-09-22",
    short_name: "Минск-ФизМат-9-чт-16.00",
    location: "3",
    course: "57",
    teacher: ["7055", "40"],
    students: [
      {
        id: "155667335",
        name: "Зубикова Елена",
      },
      {
        id: "1204686388",
        name: "Секушенко Михаил",
      },
      {
        id: "1458420361",
        name: "Юрченко Степан",
      },
      {
        id: "1471774592",
        name: "Нестерович Тереза лексеевна",
      },
      {
        id: "1976491824",
        name: "Жилинский Иван",
      },
    ],
    students_count: "5",
    camp: false,
    day_of_the_week: ["3"],
    training_day: [],
    price_per_week: "47",
    weeks: "30",
  },
  {
    id: "421183311",
    start_date: "2022-09-16",
    short_name: "Минск-Стем кидс1-пт-17.40-20.05",
    location: "3",
    course: "6",
    teacher: ["40", "7045"],
    students: [
      {
        id: "154075563",
        name: "Ларцев Артём Александрович",
      },
      {
        id: "577868357",
        name: "Рыбак Юлиана Юрьевна",
      },
      {
        id: "882727664",
        name: "Саврицкий Кирилл",
      },
      {
        id: "1221938214",
        name: "Рыбак Юлиана Юрьевна",
      },
      {
        id: "1272830382",
        name: "Сидлеронок Алиса",
      },
      {
        id: "1364183452",
        name: "Кроплевская  Маргарита",
      },
      {
        id: "1450541578",
        name: "Семашко Всеволод",
      },
      {
        id: "1487062460",
        name: "Паркалов Яромир Вячеславович",
      },
      {
        id: "1674708779",
        name: "Илья Лешкевич",
      },
      {
        id: "1690122849",
        name: "Боженков Глеб Витальевич",
      },
      {
        id: "1984912223",
        name: "Мархель Владислав Александрович",
      },
      {
        id: "2053852651",
        name: "Дубатовка Дмитрий",
      },
    ],
    students_count: "12",
    camp: false,
    day_of_the_week: ["4"],
    training_day: [],
    price_per_week: "40.15",
    weeks: "33",
  },
  {
    id: "467384289",
    start_date: "2022-09-16",
    short_name: "Минск-Senior-пт-16.40",
    location: "3",
    course: "52",
    teacher: ["7013", "40"],
    students: [
      {
        id: "880593493",
        name: "Борейчук Кирилл",
      },
      {
        id: "978836040",
        name: "Милана",
      },
      {
        id: "1673313431",
        name: "Фалей Григорий",
      },
    ],
    students_count: "3",
    camp: false,
    day_of_the_week: ["4"],
    training_day: [],
    price_per_week: "52",
    weeks: "33",
  },
  {
    id: "480640677",
    start_date: "2022-09-16",
    short_name: "Минск-Сеньор-пт-16.40",
    location: "3",
    course: "52",
    teacher: ["7013", "40"],
    students: [
      {
        id: "206152598",
        name: "Нестерович Тереза лексеевна",
      },
      {
        id: "405518615",
        name: "Вербицкая Ксения",
      },
      {
        id: "465339008",
        name: " Радченко Дарья Дмитриевна",
      },
      {
        id: "1733037115",
        name: "Цыганок Артем",
      },
      {
        id: "2063311077",
        name: "Любовь Коренькова",
      },
    ],
    students_count: "5",
    camp: false,
    day_of_the_week: ["4"],
    training_day: [],
    price_per_week: "49",
    weeks: "33",
  },
  {
    id: "481709376",
    start_date: "2022-09-17",
    short_name: "Минск-Стем Кидс 1-сб-10.00-13.10",
    location: "3",
    course: "6",
    teacher: ["7045", "40"],
    students: [
      {
        id: "102199123",
        name: "Рымченок Мирослав",
      },
      {
        id: "114809440",
        name: "Шиманович Эвелина",
      },
      {
        id: "411740027",
        name: "Бараболя Варвара Николаевна",
      },
      {
        id: "732611487",
        name: "Есепкина Виктория",
      },
      {
        id: "1595964013",
        name: "Медведева Мария",
      },
      {
        id: "1801111589",
        name: "Снитко Егор",
      },
      {
        id: "2114716909",
        name: "Макаренко Павел",
      },
    ],
    students_count: "7",
    camp: false,
    day_of_the_week: ["5"],
    training_day: [],
    price_per_week: "59.80",
    weeks: "33",
  },
  {
    id: "546117517",
    start_date: "2022-09-12",
    short_name: "Минск-Джуниор-пн-16.00",
    location: "3",
    course: "51",
    teacher: ["7015", "7011", "7048", "40"],
    students: [
      {
        id: "37442675",
        name: "Красовский Захар  Андреевич",
      },
      {
        id: "508078579",
        name: "Ковалев Юрий",
      },
      {
        id: "573361079",
        name: "Парханович Егор",
      },
      {
        id: "581078613",
        name: "Самсонов Александр",
      },
      {
        id: "601594291",
        name: "Шляхтун Андрей",
      },
      {
        id: "747007048",
        name: "Жилинский Матвей Алексеевич",
      },
      {
        id: "762902299",
        name: "Жилинский Матвей Алексеевич",
      },
      {
        id: "1288285405",
        name: "Галабурда Максим",
      },
      {
        id: "1549761544",
        name: "Тихон Алексеев",
      },
      {
        id: "1610203513",
        name: "Нечай Лолита Олеговна",
      },
      {
        id: "1748522157",
        name: "Шматко Тимофей Юрьевич",
      },
    ],
    students_count: "11",
    camp: false,
    day_of_the_week: ["0"],
    training_day: [],
    price_per_week: "49",
    weeks: "33",
  },
  {
    id: "567831087",
    start_date: "2022-09-17",
    short_name: "Минск-Анг-А1-А2-сб-вск-11.0-12.30",
    location: "3",
    course: "6701",
    teacher: ["7019", "40"],
    students: [
      {
        id: "1619277678",
        name: "Бовсюк Арсений Евгеньевич",
      },
      {
        id: "1691653475",
        name: "Игнатюк Ульяна",
      },
    ],
    students_count: "2",
    camp: false,
    day_of_the_week: ["5", "6"],
    training_day: [],
    price_per_week: "50",
    weeks: "33",
  },
  {
    id: "863591017",
    start_date: "2022-09-15",
    short_name: "Минск-Сеньор-чт-16.40",
    location: "3",
    course: "52",
    teacher: ["40", "7013"],
    students: [
      {
        id: "409981811",
        name: "Юрченко Степан",
      },
      {
        id: "495353883",
        name: "Ковалев Иван",
      },
      {
        id: "763887875",
        name: "Казанцев Никита",
      },
      {
        id: "853880263",
        name: "Морозова Арина Андреевна",
      },
      {
        id: "913351906",
        name: "Иоанн Божок",
      },
      {
        id: "1126211433",
        name: "Скурат Тимофей",
      },
      {
        id: "1307055025",
        name: "Кудинович Ярослав",
      },
      {
        id: "1388351716",
        name: "Акулич Егор Борисович",
      },
      {
        id: "1512090486",
        name: "Марцинкевич Никита Олегович",
      },
      {
        id: "1607602634",
        name: "Бабицкий Марьян ",
      },
      {
        id: "1764284402",
        name: "Давидовский Тимур",
      },
      {
        id: "1905696764",
        name: "Щедрин Евгений",
      },
      {
        id: "1965467904",
        name: "Сливец Денис ",
      },
      {
        id: "2041398757",
        name: "Касперович Дмитрий",
      },
    ],
    students_count: "14",
    camp: false,
    day_of_the_week: ["3"],
    training_day: [],
    price_per_week: "49",
    weeks: "33",
  },
  {
    id: "894781021",
    start_date: "2022-09-18",
    short_name: "Минск-Спикерклаб-вскр-15.00",
    location: "3",
    course: "56",
    teacher: ["7019", "40"],
    students: [
      {
        id: "136411375",
        name: "Логунова Дарья",
      },
      {
        id: "360067855",
        name: "Якимович Валерия",
      },
      {
        id: "615156917",
        name: "Кимович Валерия",
      },
      {
        id: "922826482",
        name: "Крутая Ксения",
      },
      {
        id: "1548064776",
        name: "Пашкевич Артем",
      },
      {
        id: "1771322350",
        name: "Стыпутька Алиса Витальевна",
      },
    ],
    students_count: "6",
    camp: false,
    day_of_the_week: ["6"],
    training_day: [],
    price_per_week: "26",
    weeks: "33",
  },
  {
    id: "911580624",
    start_date: "2022-09-14",
    short_name: "Минск-Стем Арт-ср-18.30",
    location: "3",
    course: "5",
    teacher: ["40", "7049"],
    students: [
      {
        id: "8302061",
        name: "Егоров Святослав Артемович",
      },
      {
        id: "76874289",
        name: "Шепель Мила",
      },
      {
        id: "307845580",
        name: "Шупенько Дарья Алексеевна",
      },
      {
        id: "372307967",
        name: "Герасимчук Федор Сергеевич",
      },
      {
        id: "464065605",
        name: "Тарарышко Валерия",
      },
      {
        id: "708269234",
        name: "Синявская Арина",
      },
      {
        id: "994354453",
        name: "Пугачева Мария",
      },
      {
        id: "1095271587",
        name: "Ходус Владислав",
      },
      {
        id: "1529772627",
        name: "Владимир Волохов",
      },
      {
        id: "1642959891",
        name: "Катковский Арсений",
      },
      {
        id: "1738947411",
        name: "Пенкрат  Матвей Сергеевич",
      },
      {
        id: "1793523354",
        name: "Тарабеш Никита",
      },
      {
        id: "2063733400",
        name: "Катковский Арсений",
      },
    ],
    students_count: "13",
    camp: false,
    day_of_the_week: ["2"],
    training_day: [],
    price_per_week: "27.6",
    weeks: "33",
  },
  {
    id: "928471145",
    start_date: "2022-09-17",
    short_name: "Минск-Джуниор-сб-10.00",
    location: "3",
    course: "51",
    teacher: ["40", "7039"],
    students: [
      {
        id: "57448265",
        name: "Эйсмонт Анна",
      },
      {
        id: "93078229",
        name: "Локотко Андрей",
      },
      {
        id: "645099472",
        name: "Дубик Макар",
      },
      {
        id: "897471500",
        name: "Казмирчук Алексей Александрович",
      },
      {
        id: "912803365",
        name: "Пилипенко Федор",
      },
      {
        id: "1125758751",
        name: "Шнитко Дмитрий",
      },
      {
        id: "1293226769",
        name: "Осипов Матвей",
      },
      {
        id: "2008635361",
        name: "Слесарев Роман",
      },
      {
        id: "2143075677",
        name: "Русакович Андрей",
      },
    ],
    students_count: "9",
    camp: false,
    day_of_the_week: ["5"],
    training_day: [],
    price_per_week: "49",
    weeks: "33",
  },
  {
    id: "931479816",
    start_date: "2022-09-13",
    short_name: "Минск-Стем кидс2-вт-16.00",
    location: "3",
    course: "7",
    teacher: ["40", "7011"],
    students: [
      {
        id: "49803556",
        name: "Жилач Анастасия",
      },
      {
        id: "1035212429",
        name: "Шаблинский Александр",
      },
      {
        id: "1076179354",
        name: "Олехнович Мария Дмитриевна",
      },
      {
        id: "1091136487",
        name: "Куличкова Надежда",
      },
      {
        id: "1110653071",
        name: "Тарасевич Ярослав",
      },
      {
        id: "1212149783",
        name: "Браим Александра  Евгеньевна",
      },
      {
        id: "1544771214",
        name: "Сукало Иван",
      },
      {
        id: "1760461561",
        name: "Байков Ярослав",
      },
    ],
    students_count: "8",
    camp: false,
    day_of_the_week: ["1"],
    training_day: [],
    price_per_week: "47.15",
    weeks: "33",
  },
];

export const courseValues = [
  {
    value: "5",
    label: "STEM Art",
  },
  {
    value: "6",
    label: "STEM Kids 1",
  },
  {
    value: "7",
    label: "STEM Kids 2",
  },
  {
    value: "8",
    label: "STEM START IT",
  },
  {
    value: "51",
    label: "IT - школа Junior",
  },
  {
    value: "52",
    label: "IT - школа Senior",
  },
  {
    value: "53",
    label: "IT Лицей",
  },
  {
    value: "54",
    label: "Online",
  },
  {
    value: "56",
    label: "Академия английского языка(GO!SPEAK) Speaking Club with Natives",
  },
  {
    value: "57",
    label: "Физмат 8 кл",
  },
  {
    value: "6700",
    label: "Академия английского языка(GO!SPEAK!) уровень А0",
  },
  {
    value: "6701",
    label: "Академия английского языка(GO!SPEAK!) уровень А1",
  },
  {
    value: "6703",
    label: "Академия английского языка(GO!SPEAK!) уровень А2",
  },
  {
    value: "6704",
    label: "Индивидуальные занятия(Физика)",
  },
  {
    value: "6705",
    label: "Индивидуальные занятия(Математика)",
  },
  {
    value: "6706",
    label: "Индивидуальные занятия(Русский язык)",
  },
  {
    value: "6707",
    label: "Индивидуальные занятия(Белорусский язык)",
  },
  {
    value: "6708",
    label: "Индивидуальные занятия(Химия)",
  },
  {
    value: "6709",
    label: "Индивидуальные занятия(Английский язык)",
  },
  {
    value: "6710",
    label: "Индивидуальные занятия(Биология)",
  },
  {
    value: "6711",
    label: "Индивидуальные занятия(География)",
  },
  {
    value: "6712",
    label: "Индивидуальные занятия(IT)",
  },
  {
    value: "6722",
    label: "Индивидуальные занятия(Польский язык)",
  },
  {
    value: "6723",
    label: "Индивидуальные занятия(Логопед)",
  },
  {
    value: "6801",
    label: "БАТУМИ IT - школа Senior",
  },
  {
    value: "6802",
    label: "БАТУМИ STEM Art",
  },
  {
    value: "6803",
    label: "БАТУМИ STEM Kids 1",
  },
  {
    value: "6804",
    label: "БАТУМИ STEM Kids 2",
  },
  {
    value: "6805",
    label: "БАТУМИ STEM START IT",
  },
  {
    value: "6806",
    label: "Батуми. Детский клуб-Половина дня (1я)",
  },
  {
    value: "6807",
    label: "Батуми. Детский клуб-aдаптация",
  },
  {
    value: "6808",
    label: "Батуми. Детский клуб-Стандарт",
  },
  {
    value: "6809",
    label: "Батуми. Детский клуб-Половина дня (2я)",
  },
  {
    value: "10001",
    label: "Stemlab School 1st grade",
  },
  {
    value: "10002",
    label: "Stemlab School 2nd grade",
  },
  {
    value: "10003",
    label: "Stemlab School 3rd grade",
  },
  {
    value: "10004",
    label: "Stemlab School 4th grade",
  },
  {
    value: "9",
    label: "Летний лагерь 2022",
  },
  {
    value: "10",
    label: "Летний лагерь 2022 - 2 смена(анг)",
  },
  {
    value: "11",
    label: "Летний лагерь 2022 - 1 смена (анг)",
  },
  {
    value: "12",
    label: "Летний лагерь 2022 - 1 и 4 смена (IT)",
  },
  {
    value: "15",
    label: "Осенний лагерь 2021",
  },
  {
    value: "17",
    label: "Весенний лагерь 2022",
  },
  {
    value: "26",
    label: "Зимний лагерь 6-11",
  },
  {
    value: "44",
    label: "Зимний лагерь 8-11",
  },
  {
    value: "6713",
    label: "Летний лагерь 2022 - 2 и 5 смена (IT)",
  },
  {
    value: "6714",
    label: "Летний лагерь 2022 - 3 и 6 смена (IT)",
  },
  {
    value: "61614",
    label: "Летний лагерь 2022- смена 3(анг)",
  },
  {
    value: "64614",
    label: "Летний лагерь 2022- смена 6(анг)",
  },
  {
    value: "65614",
    label: "Летний лагерь 2022- смена 6(анг)",
  },
  {
    value: "66114",
    label: "Летний лагерь 2022- смена 5(анг)",
  },
  {
    value: "66214",
    label: "Летний лагерь 2022- смена 4(анг)",
  },
  {
    value: "203131",
    label: "Батуми. Летний лагерь 2022(2 смена)",
  },
  {
    value: "267371",
    label: "Выездной лагерь",
  },
  {
    value: "6235623",
    label: "Осенний лагерь 2022",
  },
  {
    value: "20013131",
    label: "Батуми. Летний лагерь 2022(5 смена)",
  },
  {
    value: "21223131",
    label: "Батуми. Летний лагерь 2022(6 смена)",
  },
  {
    value: "21311131",
    label: "Батуми. Летний лагерь 2022(3 смена)",
  },
  {
    value: "23313131",
    label: "Батуми. Летний лагерь 2022(4 смена)",
  },
];

const columns: ColumnsType<DataType> = [
  {
    title: "ИД",
    dataIndex: "id",
    sorter: true,
    fixed: "left",
  },
  {
    title: "Название",
    dataIndex: "short_name",
    render: (text: string) => <span key={text.length}>{text}</span>,
    filters: [
      {
        text: "Минск",
        value: "Минск",
      },
    ],
  },
  {
    title: "Дата начала",
    dataIndex: "start_date",
  },
  Table.EXPAND_COLUMN,
  {
    title: "Ученики шт",
    dataIndex: "students_count",
  },
  {
    title: "курс",
    dataIndex: "course",
    render: (course: string) =>
      // eslint-disable-next-line consistent-return
      // eslint-disable-next-line array-callback-return
      courseValues.map((item) => {
        if (item.value === course) return item.label;
      }),
  },
  {
    title: "Сезон",
    dataIndex: "camp",
    render: (camp: string[]) => (camp ? "Летний лагерь" : "Школа"),
  },
  {
    title: "Дни недели",
    dataIndex: "day_of_the_week",
    render: (day_of_the_week: string[]) => {
      const color = day_of_the_week.length > 1 ? "geekblue" : "green";
<<<<<<< HEAD
      return day_of_the_week?.map((tag) => (
        <Tag color={color} key={tag}>
          {tag}
        </Tag>
      ));
=======
      return (
        <>
          {day_of_the_week?.map((tag) => (
            <Tag color={color} key={tag}>
              {tag}
            </Tag>
          ))}
        </>
      );
>>>>>>> 0520d7ea3c0f21ae1df90fea081e5f1024f9244a
    },
  },
];

const onChange = (sorter: any) => {
  console.log("params", sorter);
};

// rowSelection object indicates the need for row selection
const rowSelection = {
  onChange: (selectedRowKeys: React.Key[], selectedRows: DataType[]) => {
    console.log(
      `selectedRowKeys: ${selectedRowKeys}`,
      "selectedRows: ",
      selectedRows
    );
  },
  // getCheckboxProps: (record: DataType) => ({
  //   disabled: record.course === "Disabled User",
  //   name: record.course,
  // }),
};

const Groups: React.FC = () => (
<<<<<<< HEAD
  <Table
    rowSelection={{
      type: "checkbox",
      ...rowSelection,
    }}
    columns={columns}
    dataSource={data}
    expandable={{
      expandedRowRender: (record) =>
        record.students.map((student) => (
          <ul>
            <li>{student.name}</li>
          </ul>
        )),
      // rowExpandable: (record) => record.name !== 'Not Expandable',
    }}
    onChange={onChange}
    scroll={{ y: "70vh" }}
    rowKey="id"
    pagination={false}
    // bordered
    size="middle"
  />
=======
  <Table columns={columns} dataSource={data} onChange={onChange} />
>>>>>>> 0520d7ea3c0f21ae1df90fea081e5f1024f9244a
);

export default Groups;
