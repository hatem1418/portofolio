var Components = {

  renderFilterList: function (filters) {
    return '<ul class="filter-wrapper clearfix">' +
      filters.map(function (f, i) {
        var selectedClass = i === 0 ? ' selected' : '';
        return '<li><a href="#" class="opc-main-bg' + selectedClass + '" data-filter="' +
          f.filter + '" title="' + f.title + '">' + f.label + '</a></li>';
      }).join('') +
      '</ul>';
  },

  renderIsoBox: function (item) {
    return '<div class="iso-box ' + item.categories + ' col-md-3 col-sm-3 col-xs-12">' +
      '<a href="' + item.href + '" target="_blank">' +
        '<div class="portfolio-thumb">' +
          '<img src="' + item.img + '" class="fluid-img" alt="' + item.alt + '" loading="lazy">' +
          '<div class="portfolio-overlay">' +
            '<h3 class="portfolio-item-title">' + item.title + '</h3>' +
            '<p>' + item.description + '</p>' +
          '</div>' +
        '</div>' +
      '</a>' +
    '</div>';
  },

  renderIsoSection: function (filters, items) {
    return '<div class="iso-section">' +
      this.renderFilterList(filters) +
      '<div class="iso-box-section">' +
        '<div class="iso-box-wrapper col4-iso-box">' +
          items.map(this.renderIsoBox).join('') +
        '</div>' +
      '</div>' +
    '</div>';
  },

  renderSkillBar: function (skill) {
    return '<h4 class="tm-progress-label">' + skill.label +
      ' <small class="progress-percent-small">' + skill.value + '%</small></h4>' +
      '<div class="progress tm-progress">' +
        '<div class="progress-bar progress-bar-danger" role="progressbar" aria-valuenow="' +
          skill.value + '" aria-valuemin="0" aria-valuemax="100" style="width: ' + skill.value + '%;"></div>' +
      '</div>';
  },

  renderSkillBars: function (container, skills) {
    container.innerHTML = '<h2 class="title"><strong>Skills</strong></h2>' +
      '<p>Comprehensive skills from programming to networking, enhanced by AI tools for productivity.</p>' +
      skills.map(this.renderSkillBar).join('');
  },

  renderWorkCard: function (card) {
    return '<div class="col-md-4 col-sm-4 master">' +
      '<div class="work-wrapper">' +
        '<i class="fa ' + card.icon + '"></i>' +
        '<h3 class="text-uppercase tm-work-h3">' + card.title + '</h3>' +
        '<hr>' +
        '<p>' + card.description + '</p>' +
      '</div>' +
    '</div>';
  },

  renderWorkCards: function (container, cards) {
    container.innerHTML = cards.map(this.renderWorkCard).join('');
  },

  renderSocialLink: function (link) {
    return '<div class="col-md-4 col-sm-4 wow rotateInUpLeft" data-wow-delay="' + link.delay + '">' +
      '<div class="media ' + link.platform + '">' +
        '<a href="' + link.href + '">' +
          '<div class="media-object pull-left">' +
            '<i class="fa ' + link.icon + '"></i>' +
          '</div>' +
          '<div class="media-body">' +
            '<h4 class="media-heading tm-social-title">' + link.heading + '</h4>' +
            '<h3>' + link.label + '</h3>' +
          '</div>' +
        '</a>' +
      '</div>' +
    '</div>';
  },

  renderSocialLinks: function (container, links) {
    container.innerHTML = links.map(this.renderSocialLink).join('');
  },

  init: function () {
    var portfolioTarget = document.getElementById('portfolio-content');
    if (portfolioTarget) {
      portfolioTarget.innerHTML = this.renderIsoSection(SiteData.portfolioFilters, SiteData.portfolioItems);
    }

    var certTarget = document.getElementById('certifications-content');
    if (certTarget) {
      certTarget.innerHTML = this.renderIsoSection(SiteData.certFilters, SiteData.certItems);
    }

    var skillsTarget = document.getElementById('skills-content');
    if (skillsTarget) {
      this.renderSkillBars(skillsTarget, SiteData.skills);
    }

    var workTarget = document.getElementById('work-cards');
    if (workTarget) {
      this.renderWorkCards(workTarget, SiteData.workCards);
    }

    var socialTarget = document.getElementById('social-links');
    if (socialTarget) {
      this.renderSocialLinks(socialTarget, SiteData.socialLinks);
    }
  }
};

Components.init();
