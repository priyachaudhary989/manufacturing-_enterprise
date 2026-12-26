<?php
$sliderSlides = [
  'home' => [
    ['img15.jpeg', 'Paved driveway at a house'],
    ['img3.jpeg', 'Bathroom finished with ceramic tiles'],
    ['img14.jpeg', 'Outdoor patio with patterned tile'],
    ['img6.jpeg', 'Modern stone-clad building entrance'],
  ],
  'about' => [
    ['img11.jpeg', 'Brick and concrete block construction'],
    ['img10.jpeg', 'Terracotta floor tiles'],
    ['img4.jpeg', 'Patterned gray and white floor tiles'],
    ['img12.jpeg', 'Dark green stone wall panels'],
  ],
  'manufacturing' => [
    ['img9.jpeg', 'Tile manufacturing machinery'],
    ['img1.jpeg', 'Worker mixing material with a concrete mixer'],
    ['img2.jpeg', 'Stacked red bricks'],
    ['img7.jpeg', 'Stacked concrete masonry blocks'],
  ],
  'quality' => [
    ['img4.jpeg', 'Patterned gray and white floor tiles'],
    ['img8.jpeg', 'Warehouse storage racks'],
    ['img11.jpeg', 'Brick and concrete block construction'],
    ['img12.jpeg', 'Dark green stone wall panels'],
  ],
  'gallery' => [
    ['img5.jpeg', 'Tile showroom displays'],
    ['img10.jpeg', 'Terracotta floor tiles'],
    ['img13.jpeg', 'Bathroom finished with gray marble-style tiles'],
    ['img2.jpeg', 'Stacked red bricks'],
  ],
  'contact' => [
    ['img8.jpeg', 'Warehouse storage racks'],
    ['img12.jpeg', 'Dark green stone wall panels'],
    ['img1.jpeg', 'Worker mixing material with a concrete mixer'],
    ['img5.jpeg', 'Tile showroom displays'],
  ],
];
$slides = $sliderSlides[$activePage] ?? $sliderSlides['home'];
?>
<div class="hero-visual hero-slider" data-slider aria-label="Featured project images">
  <div class="sun-disc"></div>
  <div class="hero-slides" data-parallax data-parallax-speed="0.06">
    <?php foreach ($slides as $index => [$image, $alt]): ?>
      <img class="hero-slide<?= $index === 0 ? ' active' : '' ?>" src="assets/images/<?= htmlspecialchars($image, ENT_QUOTES, 'UTF-8') ?>" alt="<?= htmlspecialchars($alt, ENT_QUOTES, 'UTF-8') ?>">
    <?php endforeach; ?>
  </div>
  <div class="floating-card"><span class="mini-icon">✳</span><span><b>Building materials</b><small>For everyday spaces</small></span></div>
  <div class="image-caption">MATERIALS THAT SHAPE SPACES</div>
</div>
