# Decision Board

Seçimləri yaradan, müqayisə edən və nəticəni vizual göstərən responsive veb tətbiq.

## Texnologiyalar

- React 19
- Vite
- Tailwind CSS 4
- localStorage (backend yoxdur)

## Funksiyalar

- Yeni decision yaratmaq, adını redaktə etmək və silmək
- Seçimlər əlavə etmək və silmək
- Seçim edib nəticəni faizlə görmək
- Decision-lar arasında keçid
- Data səhifə yenilənəndə localStorage-da qorunur
- Validasiya (boş, çox qısa/uzun, təkrarlanan seçim)
- Empty state
- Dark mode
- Responsive: 375px və 1280px

## İşə salma

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Texniki qərarlar

- Məntiq `hooks/` qovluğunda, UI `components/` qovluğunda ayrılıb.
- Faizlər state-də saxlanmır, səslərdən hər renderdə hesablanır. Beləliklə data heç vaxt uyğunsuz olmur.
- Faizlər "largest remainder" üsulu ilə yuvarlaqlaşdırılır, cəm həmişə 100% olur.
- Bütün state yeniləmələri funksional formadadır (`setState(prev => ...)`), köhnə dəyərə görə səhv hesablama olmur.

## Təkrar klik necə idarə olunur

1. Seçim üzərinə klik yalnız seçimi işarələyir (idempotent, neçə dəfə klik olunsa da nəticə dəyişmir).
2. Səs yalnız **Choose** düyməsi ilə verilir və verildikdən dərhal sonra seçim sıfırlanır, düymə deaktiv olur. Ona görə sürətli ikiqat klik ikinci səs yarada bilmir.
3. Əlavə qoruma olaraq `useRef` ilə sinxron kilid və 400ms cooldown var. State yenilənməsini gözləmədən gələn ikinci klik də bloklanır.
4. Səslər artırılır, faizlər isə həmişə səslərdən törədilir, ona görə təkrar render nəticəni pozmur.
